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
  FiCheckCircle,
  FiAlertCircle,
  FiPlus,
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
  const [toasts, setToasts] = useState([]);
  const [flatCreateTrigger, setFlatCreateTrigger] = useState(0);
  const [blogCreateTrigger, setBlogCreateTrigger] = useState(0);

  const notify = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  }, []);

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

  const counts = {
    flats: flats.length,
    blogs: blogs.length,
    leads: analytics?.recentLeads?.length || 0,
  };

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
              {counts[tab.id] !== undefined && (
                <span style={{ opacity: 0.78, fontSize: '11px' }}>({counts[tab.id]})</span>
              )}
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
                style={{ justifyContent: 'space-between' }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                  <Icon size={17} /> {tab.label}
                </span>
                {counts[tab.id] !== undefined && (
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: active ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.1)',
                    }}
                  >
                    {counts[tab.id]}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div style={{ display: 'grid', gap: '8px' }}>
          <button
            type="button"
            onClick={() => {
              setActiveTab('flats');
              setFlatCreateTrigger((n) => n + 1);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '9px 12px',
              borderRadius: '8px',
              background: 'rgba(202, 166, 106, 0.2)',
              border: '1px solid rgba(202, 166, 106, 0.4)',
              color: '#f4ede1',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            <FiPlus size={14} /> Quick Post Flat
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('blogs');
              setBlogCreateTrigger((n) => n + 1);
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '9px 12px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#fff',
              fontSize: '12px',
              fontWeight: 700,
            }}
          >
            <FiPlus size={14} /> Quick Write Blog
          </button>
        </div>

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
            notify={notify}
          />
        )}
        {activeTab === 'flats' && (
          <FlatsManager
            flats={flats}
            onRefresh={() => fetchAll(days)}
            notify={notify}
            openTrigger={flatCreateTrigger}
          />
        )}
        {activeTab === 'blogs' && (
          <BlogsManager
            blogs={blogs}
            onRefresh={() => fetchAll(days)}
            notify={notify}
            openTrigger={blogCreateTrigger}
          />
        )}
        {activeTab === 'leads' && (
          <LeadsPanel
            leads={analytics?.recentLeads || []}
            onRefresh={() => fetchAll(days)}
            notify={notify}
          />
        )}
      </main>

      {/* Toast Stack */}
      {toasts.length > 0 && (
        <div
          aria-live="polite"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 9999,
            display: 'grid',
            gap: '8px',
            maxWidth: '340px',
          }}
        >
          {toasts.map((toast) => (
            <div
              key={toast.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 16px',
                borderRadius: '10px',
                background: toast.type === 'error' ? '#912018' : '#18312d',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 600,
                boxShadow: '0 12px 32px rgba(0,0,0,0.22)',
                border: '1px solid rgba(255,255,255,0.16)',
              }}
            >
              {toast.type === 'error' ? (
                <FiAlertCircle size={16} style={{ color: '#fecaca', flexShrink: 0 }} />
              ) : (
                <FiCheckCircle size={16} style={{ color: '#6ee7b7', flexShrink: 0 }} />
              )}
              <span>{toast.message}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
