'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiPrinter } from 'react-icons/fi';

function formatInr(amount) {
  if (!amount) return '₹0';
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} Lakh`;
  }
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function FlatCostEstimator({ priceLakhs, status }) {
  const [buyerType, setBuyerType] = useState('male'); // 'male' (6%) | 'female' (5%)
  const [downPaymentPct, setDownPaymentPct] = useState(20);

  if (!priceLakhs || priceLakhs <= 0) return null;

  const baseValue = priceLakhs * 100000;
  const stampDutyRate = buyerType === 'female' ? 0.05 : 0.06;
  const stampDuty = Math.round(baseValue * stampDutyRate);
  const registrationFee = baseValue >= 3000000 ? 30000 : Math.round(baseValue * 0.01);
  const isUnderConstruction = status === 'Under Construction';
  const gst = isUnderConstruction ? Math.round(baseValue * 0.05) : 0;
  const totalAllIn = baseValue + stampDuty + registrationFee + gst;

  const loanAmount = Math.round(baseValue * (1 - downPaymentPct / 100));
  const monthlyRate = 8.6 / 100 / 12;
  const months = 20 * 12;
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  );

  return (
    <div className="content-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '14px' }}>
        <div>
          <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '4px' }}>
            All-In Ownership Cost &amp; EMI Estimate
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>
            Mumbai BMC statutory estimate (Stamp Duty, Registration Cap &amp; GST)
          </p>
        </div>

        <div style={{ display: 'inline-flex', background: 'var(--bg-off)', padding: '4px', borderRadius: '8px' }}>
          <button
            type="button"
            onClick={() => setBuyerType('male')}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 700,
              background: buyerType === 'male' ? 'var(--primary)' : 'transparent',
              color: buyerType === 'male' ? '#fff' : 'var(--text)',
            }}
          >
            Male / Joint (6%)
          </button>
          <button
            type="button"
            onClick={() => setBuyerType('female')}
            style={{
              padding: '6px 12px',
              borderRadius: '6px',
              fontSize: '12px',
              fontWeight: 700,
              background: buyerType === 'female' ? 'var(--primary)' : 'transparent',
              color: buyerType === 'female' ? '#fff' : 'var(--text)',
            }}
          >
            Sole Female (5%)
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '16px' }}>
        <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg)' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>Agreement Value</div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary)', marginTop: '2px' }}>{formatInr(baseValue)}</div>
        </div>
        <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg)' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>
            Stamp Duty ({buyerType === 'female' ? '5%' : '6%'})
          </div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary)', marginTop: '2px' }}>{formatInr(stampDuty)}</div>
        </div>
        <div style={{ padding: '12px', borderRadius: '10px', background: 'var(--bg)' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-light)', fontWeight: 700, textTransform: 'uppercase' }}>Registration + GST</div>
          <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary)', marginTop: '2px' }}>
            {formatInr(registrationFee + gst)}
            <span style={{ display: 'block', fontSize: '11px', fontWeight: 500, color: isUnderConstruction ? 'var(--secondary)' : 'var(--success)' }}>
              {isUnderConstruction ? 'Includes 5% GST' : '0% GST (OC / Resale)'}
            </span>
          </div>
        </div>
        <div style={{ padding: '12px', borderRadius: '10px', background: '#18312d', color: '#fff' }}>
          <div style={{ fontSize: '11px', opacity: 0.8, fontWeight: 700, textTransform: 'uppercase' }}>Total Estimated Cost</div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#caa66a', marginTop: '2px' }}>{formatInr(totalAllIn)}</div>
        </div>
      </div>

      <div style={{ padding: '14px', borderRadius: '10px', background: 'var(--bg-off)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
        <div>
          <div style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary)' }}>
            Est. Home Loan EMI (20 yrs @ 8.6% p.a., {downPaymentPct}% down)
          </div>
          <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--secondary)' }}>
            ₹{emi.toLocaleString('en-IN')} / month
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label htmlFor="dp-select" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-light)' }}>
            Down Payment:
          </label>
          <select
            id="dp-select"
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border)', background: '#fff', fontSize: '13px', fontWeight: 600 }}
          >
            <option value={15}>15%</option>
            <option value={20}>20%</option>
            <option value={25}>25%</option>
            <option value={30}>30%</option>
          </select>
          <Link href="/tools/stamp-duty-calculator" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--primary)', textDecoration: 'underline', marginLeft: '6px' }}>
            Full Calculator
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '6px 10px',
              borderRadius: '6px',
              background: '#fff',
              border: '1px solid var(--border)',
              color: 'var(--primary)',
              fontSize: '12px',
              fontWeight: 600,
              marginLeft: '4px',
            }}
          >
            <FiPrinter size={13} /> Print Cost Sheet
          </button>
        </div>
      </div>
    </div>
  );
}
