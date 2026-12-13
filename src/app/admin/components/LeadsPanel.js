'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone } from 'react-icons/fi';
import styles from '../admin.module.css';

export default function LeadsPanel({ leads = [] }) {
  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Leads & Enquiries</h1>
          <p className={styles.pageSub}>
            Consultation requests submitted across the website, flat listings, and area pages.
          </p>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Recent Enquiries ({leads.length})</h2>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Contact</th>
                <th>Preference</th>
                <th>Budget & Timeline</th>
                <th>Source</th>
                <th>Submitted</th>
                <th>Quick Action</th>
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ color: 'var(--text-light)' }}>No enquiries recorded yet.</td>
                </tr>
              ) : (
                leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>
                      <strong>{lead.name}</strong>
                      <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{lead.phone}</div>
                      {lead.email && <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{lead.email}</div>}
                    </td>
                    <td>
                      <div>{lead.bhk || '—'} in {lead.location || 'Mumbai'}</div>
                    </td>
                    <td>
                      <div>{lead.budget || '—'}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{lead.timeline || '—'}</div>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeMuted}`}>{lead.source || 'website'}</span>
                    </td>
                    <td style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                      {new Date(lead.createdAt).toLocaleString()}
                    </td>
                    <td>
                      <div className={styles.actionRow}>
                        <a href={`tel:+91${lead.phone}`} className={styles.iconBtn}>
                          <FiPhone /> Call
                        </a>
                        <a
                          href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(`Hi ${lead.name}, thank you for contacting MM Properties regarding ${lead.bhk || 'your property search'} in ${lead.location || 'Mumbai'}.`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.iconBtn}
                          style={{ color: '#15803d', borderColor: '#bbf7d0', background: '#f0fdf4' }}
                        >
                          <FaWhatsapp /> WhatsApp
                        </a>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
