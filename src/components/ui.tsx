import React, { ReactNode, CSSProperties } from 'react';
import type { Status } from '../data';

// ── Status system ──────────────────────────────────────────────────────────────
export const STATUS_META: Record<Status, { label: string; color: string; bg: string; border: string; dot: string }> = {
  verified:  { label: 'Verified',   color: '#15803d', bg: '#f0fdf4', border: '#86efac', dot: '#22c55e' },
  failed:    { label: 'Failed',     color: '#b91c1c', bg: '#fef2f2', border: '#fca5a5', dot: '#ef4444' },
  review:    { label: 'Review',     color: '#b45309', bg: '#fffbeb', border: '#fcd34d', dot: '#f59e0b' },
  unverified:{ label: 'Unverified', color: '#6b7280', bg: '#f9fafb', border: '#e5e7eb', dot: '#9ca3af' },
};

export function StatusBadge({ status, size = 'sm' }: { status: Status; size?: 'xs' | 'sm' | 'md' }) {
  const m = STATUS_META[status];
  const pad = size === 'xs' ? '1px 6px' : size === 'md' ? '4px 10px' : '2px 8px';
  const fs = size === 'xs' ? 10 : size === 'md' ? 13 : 11;
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: pad, borderRadius: 99,
      background: m.bg, color: m.color, border: `1px solid ${m.border}`,
      fontSize: fs, fontWeight: 600, lineHeight: 1.5, whiteSpace: 'nowrap',
      fontFamily: 'Inter, sans-serif',
    }}>
      <span style={{ width: size === 'xs' ? 5 : 6, height: size === 'xs' ? 5 : 6, borderRadius: '50%', background: m.dot, flexShrink: 0 }} />
      {m.label}
    </span>
  );
}

// ── Button ─────────────────────────────────────────────────────────────────────
const BTN: Record<string, CSSProperties> = {
  primary:   { background: '#1d4ed8', color: '#fff', border: '1px solid #1d4ed8' },
  secondary: { background: '#fff',    color: '#374151', border: '1px solid #e5e7eb' },
  ghost:     { background: 'transparent', color: '#6b7280', border: '1px solid transparent' },
  danger:    { background: '#dc2626', color: '#fff', border: '1px solid #dc2626' },
  success:   { background: '#16a34a', color: '#fff', border: '1px solid #16a34a' },
  dark:      { background: '#111827', color: '#fff', border: '1px solid #111827' },
};
const BTN_H: Record<string, CSSProperties> = {
  primary:   { background: '#1e40af' },
  secondary: { background: '#f9fafb' },
  ghost:     { background: '#f3f4f6', color: '#374151' },
  danger:    { background: '#b91c1c' },
  success:   { background: '#15803d' },
  dark:      { background: '#1f2937' },
};
const BSIZE: Record<string, CSSProperties> = {
  xs: { height: 24, padding: '0 8px',  fontSize: 11, borderRadius: 6 },
  sm: { height: 30, padding: '0 12px', fontSize: 12, borderRadius: 7 },
  md: { height: 36, padding: '0 16px', fontSize: 13, borderRadius: 8 },
  lg: { height: 42, padding: '0 20px', fontSize: 14, borderRadius: 9 },
};

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof BTN;
  size?: keyof typeof BSIZE;
  icon?: ReactNode;
  iconRight?: ReactNode;
  loading?: boolean;
  fullWidth?: boolean;
}
export function Button({ variant = 'secondary', size = 'md', icon, iconRight, loading, fullWidth, children, style, ...rest }: BtnProps) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      {...rest}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        gap: 6, fontFamily: 'Inter, sans-serif', fontWeight: 500, cursor: 'pointer',
        transition: 'background 0.1s, box-shadow 0.1s',
        width: fullWidth ? '100%' : undefined,
        ...BTN[variant], ...BSIZE[size],
        ...(hover && !rest.disabled ? BTN_H[variant] : {}),
        ...(rest.disabled ? { opacity: 0.5, cursor: 'not-allowed' } : {}),
        ...style,
      }}
    >
      {loading ? <span style={{ width: 13, height: 13, border: '2px solid currentColor', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.6s linear infinite', display: 'inline-block' }} /> : icon}
      {children}
      {iconRight}
    </button>
  );
}

// ── Input ──────────────────────────────────────────────────────────────────────
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
  leftEl?: ReactNode;
}
export function Input({ label, hint, error, leftEl, style, ...rest }: InputProps) {
  const [focus, setFocus] = React.useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', fontFamily: 'Inter, sans-serif' }}>{label}</label>}
      <div style={{ position: 'relative' }}>
        {leftEl && <span style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af', display: 'flex', pointerEvents: 'none' }}>{leftEl}</span>}
        <input
          {...rest}
          onFocus={(e) => { setFocus(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur?.(e); }}
          style={{
            width: '100%', height: 36, borderRadius: 8,
            border: `1px solid ${error ? '#fca5a5' : focus ? '#93c5fd' : '#e5e7eb'}`,
            background: '#fff', paddingLeft: leftEl ? 32 : 12, paddingRight: 12,
            fontSize: 13, color: '#111827', fontFamily: 'Inter, sans-serif',
            outline: 'none', boxShadow: focus ? '0 0 0 3px rgba(59,130,246,0.12)' : 'none',
            transition: 'border-color 0.15s, box-shadow 0.15s',
            ...style,
          }}
        />
      </div>
      {error && <span style={{ fontSize: 11, color: '#dc2626' }}>{error}</span>}
      {hint && !error && <span style={{ fontSize: 11, color: '#9ca3af' }}>{hint}</span>}
    </div>
  );
}

// ── Select ─────────────────────────────────────────────────────────────────────
export function Select({ label, children, style, ...rest }: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: '#374151', fontFamily: 'Inter, sans-serif' }}>{label}</label>}
      <select style={{
        height: 36, borderRadius: 8, border: '1px solid #e5e7eb', background: '#fff',
        padding: '0 12px', fontSize: 13, color: '#111827', fontFamily: 'Inter, sans-serif',
        outline: 'none', cursor: 'pointer', ...style,
      }} {...rest}>
        {children}
      </select>
    </div>
  );
}

// ── Card ───────────────────────────────────────────────────────────────────────
export function Card({ children, style, padding = true, hover = false }: { children: ReactNode; style?: CSSProperties; padding?: boolean; hover?: boolean }) {
  const [h, setH] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: '#fff', borderRadius: 12,
        border: `1px solid ${h && hover ? '#d1d5db' : '#e5e7eb'}`,
        boxShadow: h && hover ? '0 4px 16px rgba(0,0,0,0.07)' : '0 1px 3px rgba(0,0,0,0.04)',
        padding: padding ? 20 : 0,
        transition: 'box-shadow 0.15s, border-color 0.15s',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// ── Stat ───────────────────────────────────────────────────────────────────────
export function Stat({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: string }) {
  return (
    <div>
      <div style={{ fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{label}</div>
      <div style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 26, color: accent || '#111827', lineHeight: 1, letterSpacing: '-0.03em' }}>{value}</div>
      {sub && <div style={{ fontSize: 12, color: '#6b7280', marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ── Confidence bar ─────────────────────────────────────────────────────────────
export function ConfBar({ value }: { value: number }) {
  const color = value >= 90 ? '#22c55e' : value >= 70 ? '#f59e0b' : '#ef4444';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 4, background: '#f3f4f6', borderRadius: 99, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${value}%`, background: color, borderRadius: 99 }} />
      </div>
      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, fontWeight: 500, color, minWidth: 30, textAlign: 'right' }}>{value}%</span>
    </div>
  );
}

// ── Score ring ─────────────────────────────────────────────────────────────────
export function ScoreRing({ score, size = 64 }: { score: number; size?: number }) {
  const color = score >= 80 ? '#22c55e' : score >= 60 ? '#f59e0b' : '#ef4444';
  const r = (size - 8) / 2;
  const c = 2 * Math.PI * r;
  const dash = (score / 100) * c;
  return (
    <svg width={size} height={size} style={{ flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#f3f4f6" strokeWidth={6} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={6}
        strokeDasharray={`${dash} ${c}`} strokeLinecap="round"
        style={{ transform: `rotate(-90deg)`, transformOrigin: `${size/2}px ${size/2}px` }} />
      <text x={size/2} y={size/2} textAnchor="middle" dominantBaseline="central"
        style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: size < 56 ? 14 : 17, fill: color }}>
        {score}
      </text>
    </svg>
  );
}

// ── Tabs ───────────────────────────────────────────────────────────────────────
export function Tabs({ tabs, active, onChange }: { tabs: string[]; active: string; onChange: (t: string) => void }) {
  return (
    <div style={{ display: 'flex', borderBottom: '1px solid #e5e7eb', gap: 0 }}>
      {tabs.map(t => (
        <button
          key={t}
          onClick={() => onChange(t)}
          style={{
            padding: '10px 16px', fontSize: 13, fontWeight: active === t ? 600 : 400,
            color: active === t ? '#111827' : '#6b7280',
            background: 'none', border: 'none', cursor: 'pointer',
            borderBottom: active === t ? '2px solid #1d4ed8' : '2px solid transparent',
            marginBottom: -1, fontFamily: 'Inter, sans-serif', transition: 'color 0.1s',
          }}
        >
          {t}
        </button>
      ))}
    </div>
  );
}

// ── Modal ──────────────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, maxW = 560 }: { open: boolean; onClose: () => void; title: string; children: ReactNode; maxW?: number }) {
  if (!open) return null;
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(17,24,39,0.5)', backdropFilter: 'blur(2px)' }} />
      <div style={{ position: 'relative', zIndex: 1, background: '#fff', borderRadius: 16, border: '1px solid #e5e7eb', boxShadow: '0 24px 64px rgba(0,0,0,0.18)', width: '100%', maxWidth: maxW, maxHeight: '88vh', display: 'flex', flexDirection: 'column', margin: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderBottom: '1px solid #f3f4f6' }}>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 15, color: '#111827' }}>{title}</span>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 2L2 12M2 2l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div style={{ overflowY: 'auto', padding: 20, flex: 1 }}>{children}</div>
      </div>
    </div>
  );
}

// ── Drawer ─────────────────────────────────────────────────────────────────────
export function Drawer({ open, onClose, title, children, width = 500 }: { open: boolean; onClose: () => void; title: string; children: ReactNode; width?: number }) {
  return (
    <>
      {open && <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(17,24,39,0.35)', zIndex: 40 }} />}
      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100%', width,
        background: '#fff', borderLeft: '1px solid #e5e7eb',
        boxShadow: '-8px 0 40px rgba(0,0,0,0.12)', zIndex: 50,
        display: 'flex', flexDirection: 'column',
        transform: open ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.25s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderBottom: '1px solid #f3f4f6', flexShrink: 0 }}>
          <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 14, color: '#111827' }}>{title}</span>
          <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 7, border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#6b7280' }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M12 2L2 12M2 2l10 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
      </div>
    </>
  );
}

// ── Alert ──────────────────────────────────────────────────────────────────────
type AlertType = 'error' | 'warning' | 'success' | 'info';
const ALERT: Record<AlertType, { bg: string; border: string; color: string }> = {
  error:   { bg: '#fef2f2', border: '#fca5a5', color: '#b91c1c' },
  warning: { bg: '#fffbeb', border: '#fcd34d', color: '#92400e' },
  success: { bg: '#f0fdf4', border: '#86efac', color: '#15803d' },
  info:    { bg: '#eff6ff', border: '#93c5fd', color: '#1e40af' },
};
export function Alert({ type, title, children }: { type: AlertType; title?: string; children: ReactNode }) {
  const s = ALERT[type];
  return (
    <div style={{ background: s.bg, border: `1px solid ${s.border}`, borderRadius: 10, padding: '12px 14px', color: s.color }}>
      {title && <div style={{ fontWeight: 600, fontSize: 12, marginBottom: 3 }}>{title}</div>}
      <div style={{ fontSize: 12, lineHeight: 1.55, opacity: 0.9 }}>{children}</div>
    </div>
  );
}

// ── Tag ────────────────────────────────────────────────────────────────────────
const TAGS: Record<string, { bg: string; color: string; border: string }> = {
  blue:   { bg: '#eff6ff', color: '#1d4ed8', border: '#bfdbfe' },
  orange: { bg: '#fff7ed', color: '#c2410c', border: '#fed7aa' },
  purple: { bg: '#f5f3ff', color: '#6d28d9', border: '#ddd6fe' },
  teal:   { bg: '#f0fdfa', color: '#0f766e', border: '#99f6e4' },
  red:    { bg: '#fef2f2', color: '#b91c1c', border: '#fca5a5' },
  grey:   { bg: '#f9fafb', color: '#4b5563', border: '#e5e7eb' },
};
export function Tag({ children, color = 'blue' }: { children: ReactNode; color?: keyof typeof TAGS }) {
  const s = TAGS[color];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', padding: '1px 7px', borderRadius: 99, fontSize: 11, fontWeight: 600, background: s.bg, color: s.color, border: `1px solid ${s.border}`, fontFamily: 'Inter, sans-serif' }}>
      {children}
    </span>
  );
}

// ── Table ──────────────────────────────────────────────────────────────────────
export function TH({ children, w }: { children?: ReactNode; w?: number | string }) {
  return (
    <th style={{ textAlign: 'left', padding: '10px 16px', fontSize: 11, fontWeight: 600, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.06em', background: '#fafafa', borderBottom: '1px solid #f3f4f6', whiteSpace: 'nowrap', width: w }}>
      {children}
    </th>
  );
}
export function TD({ children, mono, muted, style }: { children?: ReactNode; mono?: boolean; muted?: boolean; style?: CSSProperties }) {
  return (
    <td style={{ padding: '12px 16px', color: muted ? '#9ca3af' : '#374151', fontFamily: mono ? 'JetBrains Mono, monospace' : 'Inter, sans-serif', fontSize: mono ? 12 : 13, ...style }}>
      {children}
    </td>
  );
}

// ── Shared icons ───────────────────────────────────────────────────────────────
export const IcoUpload = () => <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 13V7m0 0L7.5 9.5M10 7l2.5 2.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M3.5 13.5V15A1.5 1.5 0 005 16.5h10A1.5 1.5 0 0016.5 15v-1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
export const IcoDoc = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M9 1H3.5A1.5 1.5 0 002 2.5v11A1.5 1.5 0 003.5 15h9A1.5 1.5 0 0014 13.5V6L9 1z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/><path d="M9 1v5h5M5 9h6M5 11.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>;
export const IcoDl = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M7.5 2v8M4.5 7l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 11.5v1A1.5 1.5 0 003.5 14h8a1.5 1.5 0 001.5-1.5v-1" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>;
export const IcoCheck = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 7.5l3 3 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
export const IcoSearch = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.3"/><path d="M10 10l3.5 3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/></svg>;
export const IcoPlus = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
export const IcoEdit = () => <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M9.5 2l2.5 2.5-7.5 7.5H2V9.5L9.5 2z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round"/></svg>;
export const IcoEye = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><path d="M1 7.5s2.5-5 6.5-5 6.5 5 6.5 5-2.5 5-6.5 5-6.5-5-6.5-5z" stroke="currentColor" strokeWidth="1.3"/><circle cx="7.5" cy="7.5" r="2" stroke="currentColor" strokeWidth="1.3"/></svg>;
export const IcoInfo = () => <svg width="15" height="15" viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.3"/><path d="M7.5 6.5v5M7.5 4.5v.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>;
export const IcoChevron = ({ dir = 'right' }: { dir?: 'right' | 'down' | 'left' }) => {
  const d = dir === 'right' ? 'M5.5 3l4 4-4 4' : dir === 'down' ? 'M3 5.5l4 4 4-4' : 'M8.5 3L4.5 7l4 4';
  return <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
};
