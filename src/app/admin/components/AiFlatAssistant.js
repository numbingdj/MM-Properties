'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FiMic,
  FiSquare,
  FiFileText,
  FiUpload,
  FiZap,
  FiCheckCircle,
  FiRefreshCw,
  FiX,
} from 'react-icons/fi';
import styles from '../admin.module.css';

const SAMPLE_DUMP =
  '2 BHK corner flat in Dahisar East near Western Express Highway and Metro Line 7, 685 sq ft RERA carpet, price 1.38 crore, ready to move with OC received so 0% GST, 11th floor of 22, 1 covered stilt parking, east facing, amenities include rooftop fitness deck, 24x7 security, power backup, MahaRERA P51800031492.';

function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function AiFlatAssistant({ onApply }) {
  const [mode, setMode] = useState('voice'); // 'voice' | 'text'
  const [textDump, setTextDump] = useState('');
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [processing, setProcessing] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');
  const [transcript, setTranscript] = useState('');
  const [filledSummary, setFilledSummary] = useState([]);

  const mediaRecorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);
  const timerRef = useRef(null);
  const cancelledRef = useRef(false);
  const audioFileInputRef = useRef(null);

  useEffect(() => {
    return () => {
      clearInterval(timerRef.current);
      streamRef.current?.getTracks?.().forEach((t) => t.stop());
    };
  }, []);

  const buildSummaryTags = (ext) => {
    const tags = [];
    if (ext.title) tags.push('Title');
    if (ext.bhk) tags.push(ext.bhk);
    if (ext.priceDisplay) tags.push(ext.priceDisplay);
    if (ext.carpetAreaSqft) tags.push(`${ext.carpetAreaSqft} sq.ft`);
    if (ext.locality || ext.areaSlug) tags.push(ext.locality || ext.areaSlug);
    if (ext.amenities?.length) tags.push(`${ext.amenities.length} amenities`);
    if (ext.highlights?.length) tags.push(`${ext.highlights.length} highlights`);
    return tags;
  };

  const runAudioParse = async (audioBlob, filename = 'voice-note.webm') => {
    setProcessing(true);
    setStatusText('Transcribing voice with Groq Whisper & formatting listing fields...');
    setError('');

    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, filename);

      const res = await fetch('/api/admin/flats/parse', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not process audio recording.');
      }

      setTranscript(data.transcript || '');
      setFilledSummary(buildSummaryTags(data.extracted || {}));
      onApply(data.extracted);
    } catch (err) {
      setError(err?.message || 'Voice processing failed.');
    } finally {
      setProcessing(false);
      setStatusText('');
    }
  };

  const runTextParse = async (inputText) => {
    const clean = String(inputText || '').trim();
    if (clean.length < 8) {
      setError('Please enter or paste at least a short description of the flat.');
      return;
    }

    setProcessing(true);
    setStatusText('Extracting structured flat details with Groq AI...');
    setError('');

    try {
      const res = await fetch('/api/admin/flats/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: clean }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not parse flat details.');
      }

      setTranscript(data.transcript || clean);
      setFilledSummary(buildSummaryTags(data.extracted || {}));
      onApply(data.extracted);
    } catch (err) {
      setError(err?.message || 'Text extraction failed.');
    } finally {
      setProcessing(false);
      setStatusText('');
    }
  };

  const startRecording = async () => {
    setError('');
    if (!navigator?.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setError('Microphone recording is not supported in this browser. Try uploading an audio note or pasting text.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeCandidates = [
        'audio/webm;codecs=opus',
        'audio/webm',
        'audio/mp4',
        'audio/ogg;codecs=opus',
      ];
      const supportedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
      const recorder = supportedMime
        ? new MediaRecorder(stream, { mimeType: supportedMime })
        : new MediaRecorder(stream);

      chunksRef.current = [];
      cancelledRef.current = false;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        clearInterval(timerRef.current);
        stream.getTracks().forEach((t) => t.stop());
        setRecording(false);

        if (cancelledRef.current) return;
        const mimeType = recorder.mimeType || 'audio/webm';
        const ext = mimeType.includes('mp4') ? 'm4a' : mimeType.includes('ogg') ? 'ogg' : 'webm';
        const blob = new Blob(chunksRef.current, { type: mimeType });
        if (blob.size < 500) {
          setError('Recording was too short. Please hold and speak for a few seconds.');
          return;
        }
        await runAudioParse(blob, `flat-voice.${ext}`);
      };

      mediaRecorderRef.current = recorder;
      recorder.start(250);
      setRecording(true);
      setElapsed(0);
      timerRef.current = setInterval(() => {
        setElapsed((prev) => prev + 1);
      }, 1000);
    } catch (err) {
      if (err?.name === 'NotAllowedError' || err?.name === 'SecurityError') {
        setError('Microphone permission was blocked. Allow microphone access in your browser bar or paste text below.');
      } else {
        setError('Could not access microphone. Check your audio device or use text dump mode.');
      }
    }
  };

  const stopRecording = (cancel = false) => {
    cancelledRef.current = cancel;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
  };

  return (
    <div className={styles.aiCard}>
      <div className={styles.aiHeader}>
        <div className={styles.aiTitleRow}>
          <div className={styles.aiIconBadge}>
            <FiZap size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '16px', fontFamily: 'var(--font-heading)' }}>
                AI Voice & Text Auto-Fill
              </strong>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'rgba(202, 166, 106, 0.2)',
                  color: '#f4ede1',
                }}
              >
                Groq Whisper + GPT-OSS-120B
              </span>
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.78)', marginTop: '2px' }}>
              Speak flat details or paste a raw WhatsApp message — AI fills every field for your review.
            </div>
          </div>
        </div>

        <div className={styles.aiSegmented} role="tablist" aria-label="AI input mode">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'voice'}
            className={`${styles.aiSegBtn} ${mode === 'voice' ? styles.aiSegBtnActive : ''}`}
            onClick={() => setMode('voice')}
            disabled={recording || processing}
          >
            <FiMic size={14} /> Voice Note
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'text'}
            className={`${styles.aiSegBtn} ${mode === 'text' ? styles.aiSegBtnActive : ''}`}
            onClick={() => setMode('text')}
            disabled={recording || processing}
          >
            <FiFileText size={14} /> Text Dump
          </button>
        </div>
      </div>

      <div className={styles.aiWorkspace}>
        {mode === 'voice' ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '14px', flexWrap: 'wrap' }}>
            {recording ? (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span className={styles.aiRecPulse} />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 700 }}>
                      Listening... {formatTimer(elapsed)}
                    </div>
                    <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>
                      Speak BHK, area, carpet sq.ft, price, floor, parking, RERA & amenities
                    </div>
                  </div>
                  <div className={styles.aiWave} aria-hidden="true">
                    <span className={styles.aiWaveBar} />
                    <span className={styles.aiWaveBar} />
                    <span className={styles.aiWaveBar} />
                    <span className={styles.aiWaveBar} />
                    <span className={styles.aiWaveBar} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    type="button"
                    className={styles.aiRecordBtn}
                    onClick={() => stopRecording(false)}
                  >
                    <FiSquare size={14} /> Stop & Auto-Fill
                  </button>
                  <button
                    type="button"
                    className={styles.aiUploadBtn}
                    onClick={() => stopRecording(true)}
                  >
                    <FiX size={14} /> Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={styles.aiRecordBtn}
                    disabled={processing}
                    onClick={startRecording}
                  >
                    <FiMic size={16} /> {processing ? 'Processing...' : 'Start Voice Recording'}
                  </button>
                  <button
                    type="button"
                    className={styles.aiUploadBtn}
                    disabled={processing}
                    onClick={() => audioFileInputRef.current?.click()}
                  >
                    <FiUpload size={14} /> Upload Audio Note
                  </button>
                  <input
                    ref={audioFileInputRef}
                    type="file"
                    accept="audio/*,.ogg,.m4a,.mp3,.wav,.webm"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) runAudioParse(file, file.name);
                      e.target.value = '';
                    }}
                  />
                </div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.72)' }}>
                  Supports English, Hindi & Hinglish audio (.webm, .m4a, .ogg, .mp3)
                </div>
              </>
            )}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '10px' }}>
            <textarea
              className={styles.aiTextarea}
              value={textDump}
              onChange={(e) => setTextDump(e.target.value)}
              disabled={processing}
              placeholder="Paste raw broker notes, WhatsApp forward, or quick shorthand (e.g., '2bhk in Thakur Village Kandivali E, 740 carpet, 1.62cr, Dec 2027, 15th flr, podium parking, east facing, pool gym')..."
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setTextDump(SAMPLE_DUMP)}
                disabled={processing}
                style={{
                  background: 'transparent',
                  color: '#caa66a',
                  fontSize: '12px',
                  fontWeight: 600,
                  textDecoration: 'underline',
                }}
              >
                Try sample shorthand text
              </button>
              <button
                type="button"
                className={styles.aiRecordBtn}
                disabled={processing || !textDump.trim()}
                onClick={() => runTextParse(textDump)}
              >
                <FiZap size={15} /> {processing ? 'Formatting...' : 'Extract & Auto-Fill Form'}
              </button>
            </div>
          </div>
        )}

        {statusText && (
          <div style={{ marginTop: '12px', fontSize: '13px', color: '#f4ede1', fontWeight: 500 }}>
            {statusText}
          </div>
        )}

        {error && (
          <div
            style={{
              marginTop: '12px',
              padding: '10px 12px',
              borderRadius: '8px',
              background: 'rgba(180, 35, 24, 0.28)',
              border: '1px solid rgba(254, 205, 202, 0.45)',
              color: '#ffe4e6',
              fontSize: '13px',
            }}
          >
            {error}
          </div>
        )}

        {transcript && (
          <div className={styles.aiTranscriptBox}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#caa66a' }}>
                Transcript / Source Input (Editable)
              </span>
              <button
                type="button"
                disabled={processing}
                onClick={() => runTextParse(transcript)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '5px',
                  fontSize: '11px',
                  fontWeight: 600,
                  padding: '4px 10px',
                  borderRadius: '6px',
                  background: 'rgba(255,255,255,0.12)',
                  color: '#fff',
                }}
              >
                <FiRefreshCw size={11} /> Re-Extract Fields
              </button>
            </div>
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              rows={2}
              style={{
                width: '100%',
                background: 'transparent',
                color: '#fff',
                fontSize: '13px',
                lineHeight: 1.5,
                resize: 'vertical',
              }}
            />
            {filledSummary.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap', marginTop: '8px', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '12px', color: '#a7f3d0', display: 'inline-flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                  <FiCheckCircle size={13} /> Auto-filled:
                </span>
                {filledSummary.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '11px',
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: 'rgba(57, 114, 91, 0.45)',
                      color: '#ecfdf5',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
