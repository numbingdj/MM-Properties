'use client';

import { useMemo, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiPhone, FiDownload, FiSave } from 'react-icons/fi';
import styles from '../admin.module.css';

const STATUS_OPTIONS = ['New', 'Contacted', 'Site Visit Scheduled', 'Closed'];

export default function LeadsPanel({ leads = [], onRefresh, notify }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [draftNotes, setDraftNotes] = useState({});
  const [savingId, setSavingId] = useState(null);

  const filtered = useMemo(() => {
    return leads.filter((lead) => {
      const currentStatus = lead.status || 'New';
      if (statusFilter !== 'All' && currentStatus !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${lead.name} ${lead.phone} ${lead.location} ${lead.bhk} ${lead.notes || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [leads, statusFilter, search]);

  const updateLeadField = async (lead, payload, msg) => {
    setSavingId(lead.id);
    try {
      const res = await fetch(`/api/admin/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        notify?.('Could not update lead.', 'error');
      } else {
        notify?.(msg);
        if (onRefresh) await onRefresh();
      }
    } catch {
      notify?.('Network error updating lead.', 'error');
    } finally {
      setSavingId(null);
    }
  };

  const exportCsv = () => {
    const headers = ['Name', 'Phone', 'Email', 'Location', 'BHK', 'Budget', 'Timeline', 'Status', 'Notes', 'Source', 'Submitted'];
    const escapeCsv = (val) => `"${String(val ?? '').replaceAll('"', '""')}"`;
    const rows = filtered.map((l) =>
      [
        l.name,
        l.phone,
        l.email,
        l.location,
        l.bhk,
        l.budget,
        l.timeline,
        l.status || 'New',
        l.notes || '',
        l.source || 'website',
        l.createdAt,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mm-properties-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify?.(`Exported ${filtered.length} leads to CSV.`);
  };

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Leads &amp; CRM Pipeline</h1>
          <p className={styles.pageSub}>
            Track consultation status, save advisor notes, and export enquiries across the website.
          </p>
        </div>
        <button
          type="button"
          className="btn-outline"
          onClick={exportCsv}
          disabled={filtered.length === 0}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <FiDownload /> Export CSV ({filtered.length})
        </button>
      </div>

      {/* Status Filter Pills + Search */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['All', ...STATUS_OPTIONS].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={styles.iconBtn}
              style={
                statusFilter === st
                  ? { background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)' }
                  : undefined
              }
            >
              {st}
            </button>
          ))}
        </div>

        <input
          className={styles.input}
          style={{ maxWidth: '260px', background: '#fff' }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, area..."
        />
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Enquiries ({filtered.length})</h2>
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Contact</th>
                <th>Preference &amp; Budget</th>
                <th>Pipeline Status</th>
                <th>Advisor Notes</th>
                <th>Submitted</th>
                <th>Quick Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ color: 'var(--text-light)' }}>No enquiries match your current filter.</td>
                </tr>
              ) : (
                filtered.map((lead) => {
                  const statusVal = lead.status || 'New';
                  const noteVal = draftNotes[lead.id] !== undefined ? draftNotes[lead.id] : lead.notes || '';
                  return (
                    <tr key={lead.id}>
                      <td>
                        <strong>{lead.name}</strong>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{lead.phone}</div>
                        {lead.email && <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{lead.email}</div>}
                      </td>
                      <td>
                        <div>{lead.bhk || '—'} in {lead.location || 'Mumbai'}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                          {lead.budget || '—'} &bull; {lead.timeline || '—'}
                        </div>
                      </td>
                      <td>
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={statusVal}
                          disabled={savingId === lead.id}
                          onChange={(e) =>
                            updateLeadField(lead, { status: e.target.value }, `${lead.name} moved to ${e.target.value}`)
                          }
                          className={styles.select}
                          style={{ minWidth: '155px', padding: '7px 10px', fontSize: '13px' }}
                        >
                          {STATUS_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                          <input
                            type="text"
                            value={noteVal}
                            onChange={(e) =>
                              setDraftNotes((prev) => ({ ...prev, [lead.id]: e.target.value }))
                            }
                            placeholder="Add follow-up note..."
                            className={styles.input}
                            style={{ minWidth: '170px', padding: '7px 10px', fontSize: '13px' }}
                          />
                          {draftNotes[lead.id] !== undefined && draftNotes[lead.id] !== (lead.notes || '') && (
                            <button
                              type="button"
                              className={styles.iconBtn}
                              disabled={savingId === lead.id}
                              onClick={() => updateLeadField(lead, { notes: noteVal }, `Saved note for ${lead.name}`)}
                              title="Save note"
                            >
                              <FiSave size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                      <td style={{ fontSize: '12px', color: 'var(--text-light)' }}>
                        <div>{new Date(lead.createdAt).toLocaleDateString()}</div>
                        <span className={`${styles.badge} ${styles.badgeMuted}`}>{lead.source || 'website'}</span>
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
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
