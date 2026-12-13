'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FiBarChart2,
  FiHome,
  FiFileText,
  FiUsers,
  FiLogOut,
  FiExternalLink,
} from 'react-icons/fi';
import AdminLogin from './components/AdminLogin';
import AnalyticsPanel from './components/AnalyticsPanel';
import FlatsManager from './components/FlatsManager';
import BlogsManager from './components/BlogsManager';
import LeadsPanel from './components/LeadsPanel';
import styles from './admin.module.css';

const TABS = [
  { id: 'analytics', label: 'Analytics', icon: FiBarChart2 },
  { id: 'flats', label: 'Post Flats', icon: FiHome },
  { id: 'blogs', label: 'Post Blogs', icon: FiFileText },
  { id: 'leads', label: 'Leads', icon: FiUsers },
];

export default function AdminClient({ initialAuthenticated, usingDefaultCredentials }) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [activeTab, setActiveTab] = useState('analytics');
  const [days, setDays] = useState(14);
  const [analytics, setAnalytics] = useState(null);
  const [flats, setFlats] = useState([]);
  const [blogs, setBlogs] = useState([]);

  const fetchAll = useCallback(async (selectedDays = days) => {
    const [aRes, fRes, bRes] = await Promise.all([
      fetch(`/api/admin/analytics?days=${selectedDays}`),
      fetch('/api/admin/flats'),
      fetch('/api/admin/blogs'),
    ]);

    if (aRes.status === 401 || fRes.status === 401 || bRes.status === 401) {
      setAuthenticated(false);
      return;
    }

    const [aData, fData, bData] = await Promise.all([aRes.json(), fRes.json(), bRes.json()]);
    setAnalytics(aData);
    setFlats(fData.flats || []);
    setBlogs(bData.blogs || []);
  }, [days]);

  useEffect(() => {
    if (authenticated) {
      fetchAll(days);
    }
  }, [authenticated, days, fetchAll]);

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
  };

  if (!authenticated) {
    return (
      <AdminLogin
        onSuccess={() => setAuthenticated(true)}
        usingDefaultCredentials={usingDefaultCredentials}
      />
    );
  }

  return (
    <div className={styles.adminShell}>
      {/* Mobile Top Nav */}
      <div className={styles.mobileNav}>
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`${styles.navBtn} ${active ? styles.navBtnActive : ''}`}
              style={{ width: 'auto', whiteSpace: 'nowrap' }}
            >
              <Icon size={15} /> {tab.label}
            </button>
          );
        })}
        <button type="button" onClick={handleLogout} className={styles.logoutBtn} style={{ whiteSpace: 'nowrap' }}>
          <FiLogOut size={15} /> Logout
        </button>
      </div>

      {/* Desktop Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span style={{ fontSize: '22px', color: 'var(--gold)' }}>⬡</span>
          <div>
            <div className={styles.brandTitle}>MM Properties</div>
            <div className={styles.brandSub}>Admin Console</div>
          </div>
        </div>

        <nav className={styles.navList} aria-label="Admin sections">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.navBtn} ${active ? styles.navBtnActive : ''}`}
              >
                <Icon size={17} /> {tab.label}
              </button>
            );
          })}
        </nav>

        <div className={styles.sidebarFooter}>
          <Link href="/flats" target="_blank" className={styles.extLink}>
            View Live Flats <FiExternalLink size={13} />
          </Link>
          <Link href="/guides" target="_blank" className={styles.extLink}>
            View Live Guides <FiExternalLink size={13} />
          </Link>
          <Link href="/" target="_blank" className={styles.extLink}>
            Main Website <FiExternalLink size={13} />
          </Link>
          <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
            <FiLogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.main}>
        {activeTab === 'analytics' && (
          <AnalyticsPanel
            analytics={analytics}
            days={days}
            onChangeDays={(d) => setDays(d)}
            onRefresh={() => fetchAll(days)}
          />
        )}
        {activeTab === 'flats' && (
          <FlatsManager flats={flats} onRefresh={() => fetchAll(days)} />
        )}
        {activeTab === 'blogs' && (
          <BlogsManager blogs={blogs} onRefresh={() => fetchAll(days)} />
        )}
        {activeTab === 'leads' && (
          <LeadsPanel leads={analytics?.recentLeads || []} />
        )}
      </main>
    </div>
  );
}
