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

export default function EmiCalculator() {
  const [propertyPrice, setPropertyPrice] = useState(14000000);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.6);
  const [tenureYears, setTenureYears] = useState(20);

  const safePrice = Math.max(0, Number(propertyPrice) || 0);
  const safeDpPct = Math.min(80, Math.max(10, Number(downPaymentPct) || 20));
  const downPayment = (safePrice * safeDpPct) / 100;
  const loanAmount = Math.max(0, safePrice - downPayment);
  const monthlyRate = (Number(interestRate) || 0) / 12 / 100;
  const months = Math.max(1, (Number(tenureYears) || 1) * 12);

  let emi = 0;
  if (monthlyRate > 0) {
    const factor = Math.pow(1 + monthlyRate, months);
    emi = (loanAmount * monthlyRate * factor) / (factor - 1);
  } else {
    emi = loanAmount / months;
  }

  const totalPayable = emi * months;
  const totalInterest = Math.max(0, totalPayable - loanAmount);

  return (
    <div className="calc-grid">
      <div className="content-card">
        <h2>Loan Parameters</h2>
        <div className="calc-field">
          <label htmlFor="emi-price">Property Agreement Value (₹)</label>
          <input
            id="emi-price"
            type="number"
            min="500000"
            step="100000"
            value={propertyPrice}
            onChange={(e) => setPropertyPrice(Number(e.target.value))}
          />
        </div>
        <div className="calc-field">
          <label htmlFor="emi-dp">Down Payment (%) — Typically 20%–25%</label>
          <input
            id="emi-dp"
            type="number"
            min="10"
            max="80"
            step="1"
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
          />
        </div>
        <div className="calc-field">
          <label htmlFor="emi-rate">Annual Interest Rate (%)</label>
          <input
            id="emi-rate"
            type="number"
            min="5"
            max="16"
            step="0.1"
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
          />
        </div>
        <div className="calc-field">
          <label htmlFor="emi-tenure">Loan Tenure (Years)</label>
          <input
            id="emi-tenure"
            type="number"
            min="1"
            max="30"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="calc-result-card" aria-live="polite">
        <h2>Monthly EMI Summary</h2>
        <div className="calc-metric-row">
          <span>Down Payment ({safeDpPct}%)</span>
          <strong>{formatINR(downPayment)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Principal Loan Amount</span>
          <strong>{formatINR(loanAmount)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Total Interest ({tenureYears} yrs)</span>
          <strong>{formatINR(totalInterest)}</strong>
        </div>
        <div className="calc-metric-row">
          <span>Total Principal + Interest</span>
          <strong>{formatINR(totalPayable)}</strong>
        </div>
        <div className="calc-total-row">
          <span>Estimated Monthly EMI</span>
          <strong>{formatINR(emi)}/mo</strong>
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link href="/contact" className="btn-primary" style={{ width: '100%' }}>
            Discuss Home Loan &amp; Shortlist Options
          </Link>
        </div>
      </div>
    </div>
  );
}
