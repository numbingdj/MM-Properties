'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiExternalLink, FiRefreshCw, FiTrash2 } from 'react-icons/fi';
import styles from '../admin.module.css';

export default function AnalyticsPanel({ analytics, days, onChangeDays, onRefresh }) {
  const [resetting, setResetting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmText, setConfirmText] = useState('');

  if (!analytics) {
    return <div className={styles.panel}>Loading analytics...</div>;
  }

  const {
    kpis,
    daily = [],
    sections = {},
    topPages = [],
    topFlats = [],
    topBlogs = [],
    recentEvents = [],
    storageMode,
  } = analytics;
  const maxViews = Math.max(...daily.map((d) => d.views || 0), 10);
  const totalSectionViews = Object.values(sections).reduce((a, b) => a + b, 0) || 1;

  const handleReset = async () => {
    if (confirmText.trim() !== 'RESET') return;
    setResetting(true);
    try {
      await fetch('/api/admin/analytics/reset', { method: 'POST' });
      setConfirmOpen(false);
      setConfirmText('');
      if (onRefresh) await onRefresh();
    } finally {
      setResetting(false);
    }
  };

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Analytics & Performance</h1>
          <p className={styles.pageSub}>
            Live traffic, flat inquiries, WhatsApp clicks, and content engagement across MM Properties.{' '}
            <span className={`${styles.badge} ${storageMode === 'postgres' ? styles.badgeGreen : styles.badgeGold}`} style={{ marginLeft: '6px' }}>
              {storageMode === 'postgres' ? 'Neon Postgres' : 'Local JSON Store'}
            </span>
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {[7, 14, 30].map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => onChangeDays(d)}
              className={styles.iconBtn}
              style={
                days === d
                  ? { background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)' }
                  : undefined
              }
            >
              Last {d}d
            </button>
          ))}
          {onRefresh && (
            <button type="button" onClick={onRefresh} className={styles.iconBtn} title="Refresh live data">
              <FiRefreshCw size={13} /> Refresh
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setConfirmOpen((prev) => !prev);
              setConfirmText('');
            }}
            disabled={resetting}
            className={`${styles.iconBtn} ${styles.iconBtnDanger}`}
            title="Clear demo/seeded data and start fresh real tracking"
          >
            <FiTrash2 size={13} /> Reset Data
          </button>
        </div>
      </div>

      {confirmOpen && (
        <div
          className={styles.panel}
          role="alertdialog"
          aria-label="Confirm analytics reset"
          style={{
            background: '#fef3f2',
            borderColor: '#fecdca',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: '13px', color: '#912018' }}>
            <strong>Permanent Action:</strong> Type <code>RESET</code> below to clear all analytics counters and start fresh.
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={confirmText}
              onChange={(e) => setConfirmText(e.target.value)}
              placeholder="Type RESET"
              aria-label="Type RESET to confirm"
              className={styles.input}
              style={{ width: '130px', background: '#fff' }}
            />
            <button
              type="button"
              onClick={handleReset}
              disabled={resetting || confirmText.trim() !== 'RESET'}
              className={`${styles.iconBtn} ${styles.iconBtnDanger}`}
              style={{ opacity: confirmText.trim() === 'RESET' ? 1 : 0.5 }}
            >
              {resetting ? 'Resetting...' : 'Confirm Reset'}
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmOpen(false);
                setConfirmText('');
              }}
              className={styles.iconBtn}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* KPI Cards */}
      <div className={styles.kpiGrid}>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Page Views ({days}d)</div>
          <div className={styles.kpiValue}>{kpis.periodViews.toLocaleString('en-IN')}</div>
          <div className={styles.kpiHint}>All-time: {kpis.totalViews.toLocaleString('en-IN')}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Lead &amp; CTA Clicks ({days}d)</div>
          <div className={styles.kpiValue}>{kpis.periodLeads}</div>
          <div className={styles.kpiHint}>
            WA: {kpis.totalWhatsappClicks} &bull; Calls: {kpis.totalCallClicks || 0} &bull; Shares: {kpis.totalShareClicks || 0}
          </div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Conversion Rate</div>
          <div className={styles.kpiValue}>{kpis.conversionRate}%</div>
          <div className={styles.kpiHint}>Leads + WhatsApp / Views</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Active Flats</div>
          <div className={styles.kpiValue}>{kpis.activeFlats}</div>
          <div className={styles.kpiHint}>Total inventory: {kpis.totalFlats}</div>
        </div>
        <div className={styles.kpiCard}>
          <div className={styles.kpiLabel}>Published Guides & Blogs</div>
          <div className={styles.kpiValue}>{kpis.publishedBlogs}</div>
          <div className={styles.kpiHint}>Admin posts: {kpis.dynamicBlogs}</div>
        </div>
      </div>

      {/* Daily Views & Leads Chart */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Daily Views & Leads Trend</h2>
          <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--text-light)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--primary)', display: 'inline-block' }} />
              Page Views
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--secondary)', display: 'inline-block' }} />
              Leads
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.max(daily.length, 1)}, minmax(0, 1fr))`,
            gap: '8px',
            alignItems: 'end',
            height: '200px',
            paddingTop: '16px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          {daily.map((day) => {
            const viewHeight = Math.max(6, Math.round(((day.views || 0) / maxViews) * 150));
            return (
              <div
                key={day.date}
                title={`${day.date}: ${day.views} views, ${day.leads} leads, ${day.whatsappClicks} WhatsApp`}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
              >
                <div style={{ fontSize: '10px', color: 'var(--text-light)', fontWeight: 600 }}>
                  {day.views}
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', width: '100%', justifyContent: 'center' }}>
                  <div
                    style={{
                      width: '60%',
                      maxWidth: '22px',
                      height: `${viewHeight}px`,
                      background: 'var(--primary)',
                      borderRadius: '5px 5px 0 0',
                      transition: 'height 0.25s ease',
                    }}
                  />
                  {day.leads > 0 && (
                    <div
                      style={{
                        width: '30%',
                        maxWidth: '10px',
                        height: `${Math.max(8, day.leads * 14)}px`,
                        background: 'var(--secondary)',
                        borderRadius: '4px 4px 0 0',
                      }}
                    />
                  )}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-lighter)' }}>
                  {day.date.slice(5)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Traffic by Section + Top Flats */}
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Traffic by Website Section</h2>
          </div>
          <div style={{ display: 'grid', gap: '12px' }}>
            {Object.entries(sections)
              .sort((a, b) => b[1] - a[1])
              .map(([name, count]) => {
                const pct = Math.round((count / totalSectionViews) * 100);
                return (
                  <div key={name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '4px' }}>
                      <strong>{name}</strong>
                      <span style={{ color: 'var(--text-light)' }}>{count} views ({pct}%)</span>
                    </div>
                    <div style={{ height: '8px', borderRadius: '999px', background: 'var(--bg-off)', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'var(--primary)', borderRadius: '999px' }} />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Recent Live Activity</h2>
          </div>
          <div style={{ display: 'grid', gap: '10px' }}>
            {recentEvents.length === 0 ? (
              <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>No events recorded yet.</p>
            ) : (
              recentEvents.slice(0, 7).map((evt) => (
                <div
                  key={evt.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '10px',
                    paddingBottom: '8px',
                    borderBottom: '1px solid var(--border-light)',
                    fontSize: '13px',
                  }}
                >
                  <div>
                    <span
                      className={`${styles.badge} ${
                        evt.type === 'lead'
                          ? styles.badgeGreen
                          : evt.type === 'whatsapp_click' || evt.type === 'call_click'
                          ? styles.badgeGold
                          : styles.badgeMuted
                      }`}
                      style={{ marginRight: '8px' }}
                    >
                      {evt.type === 'lead'
                        ? 'Lead'
                        : evt.type === 'whatsapp_click'
                        ? 'WhatsApp'
                        : evt.type === 'call_click'
                        ? 'Call'
                        : evt.type === 'share_click'
                        ? 'Share'
                        : 'View'}
                    </span>
                    <span>{evt.title || evt.path}</span>
                  </div>
                  <span style={{ fontSize: '11px', color: 'var(--text-lighter)', whiteSpace: 'nowrap' }}>
                    {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Top Visited Real Pages */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Top Visited Pages (Real Live URLs)</h2>
        </div>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Page Path</th>
                <th>Title</th>
                <th>Real Views</th>
              </tr>
            </thead>
            <tbody>
              {topPages.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ color: 'var(--text-light)' }}>
                    No live page views recorded yet. Visit any public page to see real traffic appear here.
                  </td>
                </tr>
              ) : (
                topPages.map((pg) => (
                  <tr key={pg.path}>
                    <td>
                      <Link href={pg.path} target="_blank" style={{ fontWeight: 600, color: 'var(--primary)' }}>
                        {pg.path}
                      </Link>
                    </td>
                    <td style={{ color: 'var(--text-light)' }}>{pg.title}</td>
                    <td><strong>{pg.views}</strong></td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Flats & Top Blogs */}
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Top Performing Flats</h2>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Flat</th>
                  <th>Area</th>
                  <th>Views</th>
                  <th>Inquiries</th>
                </tr>
              </thead>
              <tbody>
                {topFlats.map((flat) => (
                  <tr key={flat.id}>
                    <td>
                      <Link href={`/flats/${flat.slug}`} target="_blank" style={{ fontWeight: 600, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {flat.title.slice(0, 36)}{flat.title.length > 36 ? '...' : ''} <FiExternalLink size={12} />
                      </Link>
                    </td>
                    <td>{flat.areaName}</td>
                    <td><strong>{flat.views}</strong></td>
                    <td>{flat.inquiries}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>Top Performing Blog Posts</h2>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Article</th>
                  <th>Category</th>
                  <th>Views</th>
                </tr>
              </thead>
              <tbody>
                {topBlogs.length === 0 ? (
                  <tr>
                    <td colSpan={3} style={{ color: 'var(--text-light)' }}>No dynamic blog posts yet.</td>
                  </tr>
                ) : (
                  topBlogs.map((blog) => (
                    <tr key={blog.id}>
                      <td>
                        <Link href={`/guides/${blog.slug}`} target="_blank" style={{ fontWeight: 600, color: 'var(--primary)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          {blog.title.slice(0, 40)}{blog.title.length > 40 ? '...' : ''} <FiExternalLink size={12} />
                        </Link>
                      </td>
                      <td>{blog.category}</td>
                      <td><strong>{blog.views}</strong></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
