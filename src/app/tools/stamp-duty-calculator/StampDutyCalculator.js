'use client';

import { useState } from 'react';
import Link from 'next/link';

function formatINR(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export default function StampDutyCalculator() {
  const [agreementValue, setAgreementValue] = useState(12500000);
  const [ownership, setOwnership] = useState('male_or_joint');
  const [propertyStatus, setPropertyStatus] = useState('under_construction_regular');

  const safeValue = Number.isFinite(Number(agreementValue)) && Number(agreementValue) > 0 ? Number(agreementValue) : 0;
  const stampDutyRate = ownership === 'female_sole' ? 0.05 : 0.06;
  const stampDuty = safeValue * stampDutyRate;
  const registrationFee = safeValue > 3000000 ? 30000 : safeValue * 0.01;

  let gstRate = 0;
  if (propertyStatus === 'under_construction_regular') gstRate = 0.05;
  if (propertyStatus === 'under_construction_affordable') gstRate = 0.01;

  const gstAmount = safeValue * gstRate;
  const totalStatutory = stampDuty + registrationFee + gstAmount;
  const totalAcquisitionCost = safeValue + totalStatutory;

  return (
    <div className="calc-grid">
      <div className="content-card">
        <h2>Enter Property Details</h2>
        <div className="calc-field">
          <label htmlFor="sd-value">Agreement / Ready Reckoner Value (₹)</label>
          <input
            id="sd-value"
            type="number"
            min="500000"
            step="100000"
            value={agreementValue}
            onChange={(e) => setAgreementValue(Number(e.target.value))}
          />
        </div>

        <div className="calc-field">
          <label htmlFor="sd-ownership">Buyer Ownership Category (Mumbai BMC)</label>
          <select id="sd-ownership" value={ownership} onChange={(e) => setOwnership(e.target.value)}>
            <option value="male_or_joint">Male / Joint Male-Female (6% incl. Metro Cess)</option>
            <option value="female_sole">Sole Female Buyer (5% with 1% state concession)</option>
          </select>
        </div>

        <div className="calc-field">
          <label htmlFor="sd-status">Property Construction &amp; OC Status</label>
          <select id="sd-status" value={propertyStatus} onChange={(e) => setPropertyStatus(e.target.value)}>
            <option value="under_construction_regular">Under-Construction — Non-Affordable (5% GST)</option>
            <option value="under_construction_affordable">Under-Construction — Affordable Eligible (1% GST)</option>
            <option value="ready_oc_or_resale">Ready-to-Move (OC Received) / Resale (0% GST)</option>
          </select>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text-light)' }}>
          Note: Maharashtra stamp duty is assessed on the higher of Agreement Value or Ready Reckoner Value. Always verify prevailing IGR Maharashtra notifications before execution.
        </p>
      </div>

      <div className="calc-result-card" aria-live="polite">
        <h2>Estimated Statutory Breakdown</h2>
        <div className="calc-metric-row">
          <span>Agreement Value</span>
          <strong>{formatINR(safeValue)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Stamp Duty ({(stampDutyRate * 100).toFixed(0)}%)</span>
          <strong>{formatINR(stampDuty)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Registration Fee (Max ₹30,000)</span>
          <strong>{formatINR(registrationFee)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>GST ({(gstRate * 100).toFixed(0)}%)</span>
          <strong>{formatINR(gstAmount)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Total Govt. Taxes &amp; Fees</span>
          <strong>{formatINR(totalStatutory)}</strong>
        </div>
        <div className="calc-total-row">
          <span>Estimated Total Outflow</span>
          <strong>{formatINR(totalAcquisitionCost)}</strong>
        </div>
        <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <Link href="/contact" className="btn-primary" style={{ width: '100%' }}>
            Request Full Cost-Sheet Audit
          </Link>
        </div>
      </div>
    </div>
  );
}
