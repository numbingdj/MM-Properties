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

export default function CarpetAreaCalculator() {
  const [reraCarpetSqFt, setReraCarpetSqFt] = useState(650);
  const [quotedSaleableSqFt, setQuotedSaleableSqFt] = useState(950);
  const [totalPrice, setTotalPrice] = useState(14500000);

  const safeCarpet = Math.max(1, Number(reraCarpetSqFt) || 1);
  const safeSaleable = Math.max(safeCarpet, Number(quotedSaleableSqFt) || safeCarpet);
  const safePrice = Math.max(0, Number(totalPrice) || 0);

  const loadingPct = ((safeSaleable - safeCarpet) / safeCarpet) * 100;
  const efficiencyPct = (safeCarpet / safeSaleable) * 100;
  const rateOnSaleable = safePrice / safeSaleable;
  const effectiveCarpetRate = safePrice / safeCarpet;

  return (
    <div className="calc-grid">
      <div className="content-card">
        <h2>Compare Quoted vs. RERA Carpet Area</h2>
        <div className="calc-field">
          <label htmlFor="ca-carpet">Sanctioned RERA Carpet Area (sq. ft.)</label>
          <input
            id="ca-carpet"
            type="number"
            min="100"
            step="10"
            value={reraCarpetSqFt}
            onChange={(e) => setReraCarpetSqFt(Number(e.target.value))}
          />
        </div>
        <div className="calc-field">
          <label htmlFor="ca-saleable">Quoted Built-Up / Saleable Area (sq. ft.)</label>
          <input
            id="ca-saleable"
            type="number"
            min="100"
            step="10"
            value={quotedSaleableSqFt}
            onChange={(e) => setQuotedSaleableSqFt(Number(e.target.value))}
          />
        </div>
        <div className="calc-field">
          <label htmlFor="ca-price">All-Inclusive Flat Price (₹)</label>
          <input
            id="ca-price"
            type="number"
            min="500000"
            step="100000"
            value={totalPrice}
            onChange={(e) => setTotalPrice(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="calc-result-card" aria-live="polite">
        <h2>True Carpet Efficiency &amp; Rate</h2>
        <div className="calc-metric-row">
          <span>Carpet-to-Saleable Efficiency</span>
          <strong>{efficiencyPct.toFixed(1)}%</strong>
        </div>
        <div className="calc-metric-row">
          <span>Estimated Loading Factor</span>
          <strong>{loadingPct.toFixed(1)}%</strong>
        </div>
        <div className="calc-metric-row">
          <span>Quoted Rate on Saleable Area</span>
          <strong>{formatINR(rateOnSaleable)}/sq.ft.</strong>
        </div>
        <div className="calc-total-row">
          <span>True Rate per RERA Carpet Sq.Ft.</span>
          <strong>{formatINR(effectiveCarpetRate)}</strong>
        </div>
        <div style={{ marginTop: '20px' }}>
          <Link href="/services/fair-price-analysis" className="btn-primary" style={{ width: '100%' }}>
            Request Fair Price Analysis
          </Link>
        </div>
      </div>
    </div>
  );
}
