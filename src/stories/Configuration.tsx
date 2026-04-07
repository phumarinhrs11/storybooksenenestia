import React, { useState } from 'react';
import { InputField, type InputFieldState, type InputFieldSize, type InputFieldTrailingIcon } from './InputField';
import logoLight from './LogoLight.svg';

// ─── Color Presets ─────────────────────────────────────────────────────────────
const COLOR_PRESETS = [
  {
    label: 'OE Theme',
    primary: '#5273A1',
    primaryLight: '#E5EAF1',
    primaryDark: '#2B3E59',
    gradient: 'linear-gradient(135deg, #5273A1 0%, #3A5274 100%)',
  },
  {
    label: 'Senestia CI',
    primary: '#802CEB',
    primaryLight: '#F5F4FB',
    primaryDark: '#49158C',
    gradient: 'linear-gradient(135deg, #802CEB 0%, #5A1DA9 100%)',
  },
] as const;

// ─── Font Options (mapped from design system typography) ───────────────────────
const FONT_OPTIONS = [
  {
    label: 'Sarabun',
    value: `'Sarabun', system-ui, sans-serif`,
    tag: 'Design System Default',
    tagColor: '#5273A1',
  },
  {
    label: 'System UI',
    value: `system-ui, -apple-system, BlinkMacSystemFont, sans-serif`,
    tag: 'System',
    tagColor: '#6A6E83',
  },
  {
    label: 'Inter',
    value: `'Inter', system-ui, sans-serif`,
    tag: 'Google',
    tagColor: '#6A6E83',
  },
] as const;

// ─── Typography Scale — matched exactly to FoundationTypographyTypeScale.mdx ───
const TYPE_SCALE = [
  // HEADING
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H1', scale: 'Heading 1', size: 36, weight: 700, lh: 52, preview: 'Main page title' },
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H2', scale: 'Heading 2', size: 28, weight: 700, lh: 40, preview: 'Section title' },
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H3', scale: 'Heading 3', size: 24, weight: 700, lh: 36, preview: 'Card / module title' },
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H4', scale: 'Heading 4', size: 18, weight: 700, lh: 28, preview: 'Page section title' },
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H5', scale: 'Heading 5', size: 16, weight: 700, lh: 24, preview: 'Small headings / lead' },
  { badge: 'HEADING', badgeBg: '#dbeafe', badgeText: '#1d4ed8', token: 'Heading/H6', scale: 'Heading 6', size: 14, weight: 700, lh: 20, preview: 'Sub titles' },
  // CAPTION
  { badge: 'CAPTION', badgeBg: '#fce7f3', badgeText: '#9d174d', token: 'Caption/C1', scale: 'Caption 1', size: 24, weight: 500, lh: 36, preview: 'Helper text' },
  { badge: 'CAPTION', badgeBg: '#fce7f3', badgeText: '#9d174d', token: 'Caption/C2', scale: 'Caption 2', size: 18, weight: 500, lh: 26, preview: 'Helper text' },
  { badge: 'CAPTION', badgeBg: '#fce7f3', badgeText: '#9d174d', token: 'Caption/C3', scale: 'Caption 3', size: 16, weight: 500, lh: 24, preview: 'Helper text' },
  { badge: 'CAPTION', badgeBg: '#fce7f3', badgeText: '#9d174d', token: 'Caption/C4', scale: 'Caption 4', size: 14, weight: 500, lh: 20, preview: 'Helper text' },
  { badge: 'CAPTION', badgeBg: '#fce7f3', badgeText: '#9d174d', token: 'Caption/C5', scale: 'Caption 5', size: 12, weight: 500, lh: 18, preview: 'Helper text' },
  // LABEL
  { badge: 'LABEL',   badgeBg: '#d1fae5', badgeText: '#065f46', token: 'Label/L1',   scale: 'Label 1',   size: 16, weight: 700, lh: 24, preview: 'Field label' },
  { badge: 'LABEL',   badgeBg: '#d1fae5', badgeText: '#065f46', token: 'Label/L2',   scale: 'Label 2',   size: 14, weight: 700, lh: 20, preview: 'Field label' },
  { badge: 'LABEL',   badgeBg: '#d1fae5', badgeText: '#065f46', token: 'Label/L3',   scale: 'Label 3',   size: 12, weight: 700, lh: 18, preview: 'Field label' },
  // BODY
  { badge: 'BODY',    badgeBg: '#ede9fe', badgeText: '#5b21b6', token: 'Body/B1',    scale: 'Body 1',    size: 16, weight: 400, lh: 24, preview: 'Supporting content' },
  { badge: 'BODY',    badgeBg: '#ede9fe', badgeText: '#5b21b6', token: 'Body/B2',    scale: 'Body 2',    size: 14, weight: 400, lh: 22, preview: 'Supporting content' },
  { badge: 'BODY',    badgeBg: '#ede9fe', badgeText: '#5b21b6', token: 'Body/B3',    scale: 'Body 3',    size: 12, weight: 400, lh: 18, preview: 'Supporting content' },
  // SUPPORT
  { badge: 'SUPPORT', badgeBg: '#ccfbf1', badgeText: '#0f766e', token: 'Support/S1', scale: 'Support S1', size: 10, weight: 700, lh: 14, preview: 'Support text' },
  { badge: 'SUPPORT', badgeBg: '#ccfbf1', badgeText: '#0f766e', token: 'Support/S2', scale: 'Support S2', size: 10, weight: 500, lh: 14, preview: 'Support text' },
];

// ─── Input Field config options ────────────────────────────────────────────────
const INPUT_SIZES: { label: string; value: InputFieldSize }[] = [
  { label: 'SM', value: 'sm' },
  { label: 'MD', value: 'md' },
  { label: 'LG', value: 'lg' },
];

const INPUT_STATES: { label: string; value: InputFieldState }[] = [
  { label: 'Idle', value: 'Idle' },
  { label: 'Active', value: 'Active' },
  { label: 'Filled', value: 'Filled' },
  { label: 'Disable', value: 'Disable' },
  { label: 'Invalid', value: 'Idle invalid' },
  { label: 'Skeleton', value: 'Skeleton' },
];

const TRAILING_ICONS: { label: string; value: InputFieldTrailingIcon | '' }[] = [
  { label: 'None', value: '' },
  { label: 'Clear', value: 'clear' },
  { label: 'Search', value: 'search' },
  { label: 'Password', value: 'password' },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return { r, g, b };
}
function luminance(hex: string) {
  const { r, g, b } = hexToRgb(hex);
  const f = (v: number) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastText(hex: string) { return luminance(hex) > 0.179 ? '#1B1D22' : '#FFFFFF'; }

// ─── Section Header (collapsible) ─────────────────────────────────────────────
const SectionHeader: React.FC<{
  label: string;
  open: boolean;
  onToggle: () => void;
  accent?: string;
}> = ({ label, open, onToggle, accent = '#9A9DAD' }) => (
  <button
    onClick={onToggle}
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      background: 'none',
      border: 'none',
      padding: 0,
      cursor: 'pointer',
      marginBottom: open ? 10 : 0,
    }}
  >
    <span style={{ fontSize: 11, fontWeight: 800, color: accent, letterSpacing: '0.08em', textTransform: 'uppercase' as const }}>
      {label}
    </span>
    <svg
      width="14" height="14" viewBox="0 0 16 16" fill="none"
      style={{ transform: open ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s', opacity: 0.4 }}
    >
      <path d="M4 6l4 4 4-4" stroke="#1B1D22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  </button>
);

// ─── Small toggle button group ─────────────────────────────────────────────────
function ToggleGroup<T extends string>({
  options, value, onChange, primary,
}: {
  options: { label: string; value: T }[];
  value: T;
  onChange: (v: T) => void;
  primary: string;
}) {
  return (
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {options.map((o) => (
        <button
          key={o.value}
          onClick={() => onChange(o.value)}
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            border: value === o.value ? `1.5px solid ${primary}` : '1.5px solid #EBECEF',
            background: value === o.value ? `${primary}14` : '#F8F8F9',
            color: value === o.value ? primary : '#6A6E83',
            fontSize: 11,
            fontWeight: 700,
            cursor: 'pointer',
            transition: 'all 0.12s',
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

// ─── Tiny text input ───────────────────────────────────────────────────────────
const MiniInput: React.FC<{ label: string; value: string; onChange: (v: string) => void; placeholder?: string; font?: string }> = ({
  label, value, onChange, placeholder, font,
}) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
    <span style={{ fontSize: 10, fontWeight: 700, color: '#9A9DAD', letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</span>
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={{
        fontSize: 12,
        fontFamily: font || 'inherit',
        padding: '5px 8px',
        borderRadius: 7,
        border: '1.5px solid #EBECEF',
        background: '#FAFAFA',
        color: '#1B1D22',
        outline: 'none',
        width: '100%',
        boxSizing: 'border-box' as const,
      }}
    />
  </div>
);

// ─── Main Component ────────────────────────────────────────────────────────────
export const Configuration: React.FC = () => {
  // ── Color state ──
  const [presetIdx, setPresetIdx] = useState(0);
  const [customColor, setCustomColor] = useState('');

  // ── Typography state ──
  const [fontIdx, setFontIdx] = useState(0); // default = Sarabun
  const [openTypo, setOpenTypo] = useState(true);

  // ── Input Field config state ──
  const [openInput, setOpenInput] = useState(true);
  const [inputSize, setInputSize] = useState<InputFieldSize>('md');
  const [inputState, setInputState] = useState<InputFieldState>('Idle');
  const [inputLabel, setInputLabel] = useState('Email Address');
  const [inputPlaceholder, setInputPlaceholder] = useState('you@example.com');
  const [inputHelper, setInputHelper] = useState("We'll never share your email");
  const [inputError, setInputError] = useState('Please enter a valid email');
  const [inputTrailing, setInputTrailing] = useState<InputFieldTrailingIcon | ''>('search');
  const [inputRequired, setInputRequired] = useState(false);
  const [inputLeading, setInputLeading] = useState(false);
  const [inputValue, setInputValue] = useState('');

  // ── Color section state ──
  const [openColor, setOpenColor] = useState(true);
  const [openComponents, setOpenComponents] = useState(false);

  // ── Left panel tab ──
  const [leftTab, setLeftTab] = useState<'tokens' | 'components'>('tokens');
  const [componentSearch, setComponentSearch] = useState('');
  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);

  // Derived
  const preset = COLOR_PRESETS[presetIdx];
  const primary = customColor || preset.primary;
  const primaryLight = customColor ? `${customColor}18` : preset.primaryLight;
  const primaryDark = customColor || preset.primaryDark;
  const font = FONT_OPTIONS[fontIdx].value;
  const onPrimary = contrastText(primary);
  const BASE: React.CSSProperties = { fontFamily: font, margin: 0 };

  const isInputInvalid = inputState.includes('invalid');

  const NAV_ITEMS = [
    { label: 'Senestia CI', href: '/?path=/docs/foundation-color-senestia-ci--docs', dot: '#802CEB' },
    { label: 'OE Theme', href: '/?path=/docs/foundation-color-oe-theme--docs', dot: '#5273A1' },
    { label: 'Grayscale', href: '/?path=/docs/foundation-color-grayscale--docs', dot: '#6A6E83' },
    { label: 'Typography', href: '/?path=/docs/foundation-typography--docs', dot: '#F59E0B' },
    { label: 'Input Field', href: '/?path=/docs/forms-and-input-input-field--docs', dot: '#10B981' },
  ];

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', fontFamily: font }}>

      {/* ══ LEFT PANEL ══════════════════════════════════════════════════════════ */}
      <aside style={{
        width: 272,
        minWidth: 272,
        background: '#ffffff',
        borderRight: '1px solid #EBECEF',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}>
        {/* Header */}
        <div style={{ padding: '16px 16px 12px', borderBottom: '1px solid #EBECEF' }}>
          {/* Segmented tab control */}
          <div style={{ display: 'flex', background: '#F0F1F4', borderRadius: 14, padding: 4 }}>
            {(['tokens', 'components'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => { setLeftTab(tab); setSelectedComponent(null); }}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  borderRadius: 10,
                  border: 'none',
                  background: leftTab === tab ? '#ffffff' : 'transparent',
                  color: leftTab === tab ? '#1B1D22' : '#9A9DAD',
                  fontSize: 13,
                  fontWeight: leftTab === tab ? 700 : 500,
                  cursor: 'pointer',
                  boxShadow: leftTab === tab ? '0 1px 4px rgba(0,0,0,0.10)' : 'none',
                  transition: 'all 0.15s',
                }}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 20px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ════ TOKENS TAB ════ */}
        {leftTab === 'tokens' && <>

          {/* ── PRIMARY COLOR ── */}
          <section>
            <SectionHeader label="Primary Color" open={openColor} onToggle={() => setOpenColor(!openColor)} />
            {openColor && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                {COLOR_PRESETS.map((p, i) => (
                  <button
                    key={p.label}
                    onClick={() => { setPresetIdx(i); setCustomColor(''); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px',
                      borderRadius: 10,
                      border: presetIdx === i && !customColor ? `2px solid ${p.primary}` : '2px solid transparent',
                      background: presetIdx === i && !customColor ? `${p.primary}10` : '#F8F8F9',
                      cursor: 'pointer', textAlign: 'left', width: '100%',
                    }}
                  >
                    <div style={{ width: 26, height: 26, borderRadius: 7, background: p.gradient, flexShrink: 0, border: '1px solid rgba(0,0,0,0.08)' }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, color: '#1B1D22', lineHeight: '17px' }}>{p.label}</div>
                      <div style={{ fontSize: 10, color: '#9A9DAD', fontFamily: font }}>{p.primary}</div>
                    </div>
                  </button>
                ))}
                {/* Custom picker */}
                <label style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '7px 10px',
                  borderRadius: 10,
                  border: customColor ? `2px solid ${customColor}` : '2px solid #EBECEF',
                  background: customColor ? `${customColor}10` : '#F8F8F9',
                  cursor: 'pointer',
                  position: 'relative',
                }}>
                  <div style={{ width: 20, height: 20, borderRadius: 6, background: customColor || '#EBECEF', border: '1px solid rgba(0,0,0,0.1)', flexShrink: 0 }} />
                  <span style={{ fontSize: 11, fontWeight: 600, color: customColor ? '#1B1D22' : '#9A9DAD', fontFamily: font, flex: 1 }}>
                    {customColor || 'Custom…'}
                  </span>
                  {customColor && (
                    <span
                      onClick={(e) => { e.preventDefault(); setCustomColor(''); }}
                      style={{ fontSize: 10, color: '#9A9DAD', cursor: 'pointer', padding: '0 2px' }}
                    >✕</span>
                  )}
                  <input type="color" value={customColor || primary} onChange={(e) => setCustomColor(e.target.value)}
                    style={{ position: 'absolute', opacity: 0, width: 0, height: 0, pointerEvents: 'none' }} />
                </label>
              </div>
            )}
          </section>

          <div style={{ height: 1, background: '#F0F1F4' }} />

          {/* ── TYPOGRAPHY ── */}
          <section>
            <SectionHeader label="Typography" open={openTypo} onToggle={() => setOpenTypo(!openTypo)} />
            {openTypo && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {/* Font family */}
                <div style={{ fontSize: 10, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 2 }}>Font Family</div>
                {FONT_OPTIONS.map((f, i) => (
                  <button
                    key={f.label}
                    onClick={() => setFontIdx(i)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                      borderRadius: 10,
                      border: fontIdx === i ? `2px solid ${primary}` : '2px solid transparent',
                      background: fontIdx === i ? `${primary}10` : '#F8F8F9',
                      cursor: 'pointer', width: '100%', textAlign: 'left',
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: '#1B1D22', fontFamily: f.value, lineHeight: '18px' }}>{f.label}</div>
                      <div style={{ fontSize: 9, fontWeight: 700, color: f.tagColor, letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 1 }}>{f.tag}</div>
                    </div>
                    <span style={{ fontSize: 16, fontFamily: f.value, color: fontIdx === i ? primary : '#CFD1D9', fontWeight: 700 }}>Aa</span>
                  </button>
                ))}

                {/* Type scale preview */}
                <div style={{ fontSize: 10, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 6 }}>Type Scale Preview</div>
                <div style={{ background: '#F8F8F9', borderRadius: 10, padding: '10px 12px', display: 'flex', flexDirection: 'column', gap: 6, border: '1px solid #EBECEF' }}>
                  {TYPE_SCALE.filter((t) => ['Heading/H1','Heading/H2','Heading/H3','Caption/C1','Label/L1','Body/B1','Support/S1'].includes(t.token)).map((t) => (
                    <div key={t.token} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 9, fontWeight: 800, color: t.badgeText, background: t.badgeBg, padding: '1px 5px', borderRadius: 4, flexShrink: 0, letterSpacing: '0.03em', textTransform: 'uppercase', whiteSpace: 'nowrap' }}>
                        {t.scale}
                      </span>
                      <span style={{ fontFamily: font, fontSize: Math.min(t.size * 0.55, 15), fontWeight: t.weight, color: '#1B1D22', lineHeight: 1.3, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                        {t.preview}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>

        {/* end tokens tab */}
        </>}

        {/* ════ COMPONENTS TAB ════ */}
        {leftTab === 'components' && (() => {
          const COMPONENT_LIST = [
            { key: 'input', name: 'Input Field', desc: 'Capture user text input', available: true },
          ];

          const filtered = COMPONENT_LIST.filter(
            (c) => c.name.toLowerCase().includes(componentSearch.toLowerCase()) ||
                   c.desc.toLowerCase().includes(componentSearch.toLowerCase())
          );

          if (selectedComponent === 'input') {
            return (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {/* Back button */}
                <button
                  onClick={() => setSelectedComponent(null)}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', padding: 0, color: '#6A6E83', fontSize: 12, fontWeight: 600 }}
                >
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                    <path d="M10 4l-4 4 4 4" stroke="#6A6E83" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Back to Components
                </button>

                <div style={{ fontSize: 15, fontWeight: 700, color: '#1B1D22', fontFamily: font }}>Input Field</div>
                <div style={{ height: 1, background: '#F0F1F4' }} />

                {/* Size */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: 6 }}>Size</div>
                  <select
                    value={inputSize}
                    onChange={(e) => setInputSize(e.target.value as InputFieldSize)}
                    style={{
                      width: '100%', padding: '7px 10px', borderRadius: 8, border: `1.5px solid ${primary}`, background: `${primary}0a`,
                      color: '#1B1D22', fontSize: 12, fontWeight: 700, fontFamily: font, cursor: 'pointer', outline: 'none',
                      appearance: 'none' as const,
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 16 16' fill='none'%3E%3Cpath d='M4 6l4 4 4-4' stroke='%236A6E83' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                      backgroundRepeat: 'no-repeat', backgroundPosition: 'right 10px center', paddingRight: 28,
                    }}
                  >
                    {INPUT_SIZES.map((s) => (
                      <option key={s.value} value={s.value}>{s.label} — {s.value === 'sm' ? '32px' : s.value === 'md' ? '40px' : '48px'}</option>
                    ))}
                  </select>
                </div>

                {/* State */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: 6 }}>State</div>
                  <ToggleGroup options={INPUT_STATES} value={inputState} onChange={setInputState} primary={primary} />
                </div>

                <MiniInput label="Label" value={inputLabel} onChange={setInputLabel} placeholder="Label text" font={font} />
                <MiniInput label="Placeholder" value={inputPlaceholder} onChange={setInputPlaceholder} placeholder="Placeholder…" font={font} />
                {isInputInvalid
                  ? <MiniInput label="Error Text" value={inputError} onChange={setInputError} placeholder="Error message" font={font} />
                  : <MiniInput label="Helper Text" value={inputHelper} onChange={setInputHelper} placeholder="Helper text" font={font} />
                }

                {/* Trailing Icon */}
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: 6 }}>Trailing Icon</div>
                  <ToggleGroup options={TRAILING_ICONS} value={inputTrailing} onChange={setInputTrailing} primary={primary} />
                </div>

                {/* Toggles */}
                <div style={{ display: 'flex', gap: 6 }}>
                  {[
                    { label: 'Required', val: inputRequired, set: setInputRequired },
                    { label: 'Leading Icon', val: inputLeading, set: setInputLeading },
                  ].map(({ label, val, set }) => (
                    <button key={label} onClick={() => set(!val)} style={{
                      flex: 1, padding: '5px 0', borderRadius: 8, fontSize: 11, fontWeight: 700, cursor: 'pointer',
                      border: val ? `1.5px solid ${primary}` : '1.5px solid #EBECEF',
                      background: val ? `${primary}14` : '#F8F8F9',
                      color: val ? primary : '#9A9DAD',
                    }}>{label}</button>
                  ))}
                </div>

                {/* Preview */}
                <div style={{ padding: '14px', background: '#F8F8F9', borderRadius: 10, border: '1px solid #EBECEF' }}>
                  <div style={{ fontSize: 9, fontWeight: 700, color: '#B5B7C3', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: 10 }}>Live Preview</div>
                  <InputField
                    label={inputLabel || 'Label'}
                    placeholder={inputPlaceholder || 'Placeholder'}
                    value={inputValue}
                    onChange={setInputValue}
                    helperText={!isInputInvalid ? inputHelper : undefined}
                    errorText={isInputInvalid ? inputError : undefined}
                    state={inputState}
                    size={inputSize}
                    required={inputRequired}
                    leadingIcon={inputLeading}
                    trailingIcon={inputTrailing || undefined}
                  />
                </div>
              </div>
            );
          }

          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {/* Search */}
              <div style={{ position: 'relative', marginBottom: 8 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#B5B7C3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                  style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
                  <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  value={componentSearch}
                  onChange={(e) => setComponentSearch(e.target.value)}
                  placeholder="Search components..."
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '10px 12px 10px 34px',
                    fontSize: 13, fontFamily: font, border: '1.5px solid #EBECEF',
                    borderRadius: 12, background: '#FAFAFA', color: '#1B1D22', outline: 'none',
                  }}
                />
              </div>

              {/* Component list */}
              {filtered.map((c, i) => (
                <div
                  key={c.key}
                  onClick={() => c.available && setSelectedComponent(c.key)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '14px 4px',
                    borderBottom: i < filtered.length - 1 ? '1px solid #F0F1F4' : 'none',
                    cursor: c.available ? 'pointer' : 'default',
                    opacity: c.available ? 1 : 0.45,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#1B1D22', marginBottom: 3 }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: '#9A9DAD' }}>{c.desc}</div>
                  </div>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, opacity: c.available ? 0.4 : 0.2 }}>
                    <path d="M6 4l4 4-4 4" stroke="#1B1D22" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              ))}

              {filtered.length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px 0', color: '#C4C6D0', fontSize: 13 }}>No components found</div>
              )}
            </div>
          );
        })()}

        </div>

        {/* Footer */}
        <div style={{ padding: '10px 20px', borderTop: '1px solid #EBECEF', display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: primaryLight, border: `1px solid ${primary}40`, borderRadius: 20, padding: '3px 10px' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: primary }} />
            <span style={{ fontSize: 10, fontWeight: 700, color: primaryDark, letterSpacing: '0.04em' }}>{customColor ? 'Custom' : preset.label}</span>
          </div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: '#F8F8F9', border: '1px solid #EBECEF', borderRadius: 20, padding: '3px 10px' }}>
            <span style={{ fontSize: 10, fontWeight: 700, color: '#6A6E83', fontFamily: FONT_OPTIONS[fontIdx].value }}>{FONT_OPTIONS[fontIdx].label}</span>
          </div>
        </div>
      </aside>

      {/* ══ RIGHT PANEL ═════════════════════════════════════════════════════════ */}
      <main style={{ flex: 1, overflowY: 'auto', background: '#f8f9fb' }}>

        {/* ── Navbar ── */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 40px', height: 56,
          background: '#ffffff', borderBottom: '1px solid #EBECEF',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <img src={logoLight} height={28} style={{ display: 'block' }} alt="Senestia" />
          <div style={{ display: 'flex', gap: 28, alignItems: 'center' }}>
            {['Product', 'Solutions', 'Pricing'].map((item) => (
              <span key={item} style={{ ...BASE, fontSize: 13, fontWeight: 500, color: '#6A6E83', cursor: 'pointer' }}>{item}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {/* moon icon */}
            <div style={{ width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6A6E83" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            </div>
            <span style={{ ...BASE, fontSize: 13, fontWeight: 500, color: '#1B1D22', cursor: 'pointer' }}>Log in</span>
            <button style={{ ...BASE, background: primary, color: onPrimary, border: 'none', borderRadius: 8, padding: '7px 18px', fontSize: 13, fontWeight: 700, cursor: 'pointer' }}>
              Sign up
            </button>
          </div>
        </nav>

        {/* ── Hero Section ── */}
        <div style={{ background: '#ffffff', padding: '80px 40px 72px', textAlign: 'center' }}>
          <h1 style={{ ...BASE, fontSize: 52, fontWeight: 800, color: '#111827', lineHeight: 1.15, marginBottom: 0 }}>
            Build Beautiful Products
          </h1>
          <h1 style={{ ...BASE, fontSize: 52, fontWeight: 800, color: primary, lineHeight: 1.15, marginBottom: 20, marginTop: 0 }}>
            With Custom Tokens
          </h1>
          <p style={{ ...BASE, fontSize: 16, color: '#6A6E83', lineHeight: 1.75, maxWidth: 560, margin: '0 auto 36px' }}>
            Stop struggling with hardcoded values. Use our token generator to visualize and export your design system in seconds.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <button style={{ ...BASE, background: primary, color: onPrimary, border: 'none', borderRadius: 10, padding: '13px 32px', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}>
              Get Started
            </button>
            <button style={{ ...BASE, background: 'transparent', color: '#1B1D22', border: '1.5px solid #EBECEF', borderRadius: 10, padding: '13px 32px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>
              Learn More
            </button>
          </div>
        </div>

        {/* ── Features Section ── */}
        <div style={{ background: '#f8f9fb', padding: '64px 40px' }}>
          <div style={{ textAlign: 'center', marginBottom: 44 }}>
            <h2 style={{ ...BASE, fontSize: 32, fontWeight: 800, color: '#111827', marginBottom: 10 }}>Everything you need</h2>
            <p style={{ ...BASE, fontSize: 15, color: '#6A6E83' }}>A complete toolkit for your design system</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            {[
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                ),
                title: 'Fast Iteration',
                desc: 'Instantly see how your changes affect the entire look and feel of your application.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                ),
                title: 'Responsive Design',
                desc: 'Our tokens work perfectly across all device sizes and screen resolutions.',
              },
              {
                icon: (
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M9 12l2 2 4-4" />
                  </svg>
                ),
                title: 'Production Ready',
                desc: 'Export clean, optimized Tailwind config files ready for your production build.',
              },
            ].map((f) => (
              <div key={f.title} style={{ background: '#ffffff', borderRadius: 14, border: '1px solid #EBECEF', padding: '28px 24px', display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: `${primary}12`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {f.icon}
                </div>
                <div style={{ ...BASE, fontSize: 16, fontWeight: 700, color: '#111827' }}>{f.title}</div>
                <div style={{ ...BASE, fontSize: 13, color: '#6A6E83', lineHeight: 1.6 }}>{f.desc}</div>
                <a href="#" style={{ ...BASE, fontSize: 13, fontWeight: 600, color: primary, textDecoration: 'none', marginTop: 4 }}>
                  Read more →
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* ── Input Field Section (live config) ── */}
        <div style={{ background: '#f8f9fb', padding: '56px 40px 72px', borderTop: '1px solid #EBECEF' }}>
          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2 style={{ ...BASE, fontSize: 28, fontWeight: 800, color: '#111827', marginBottom: 8 }}>Input Field</h2>
            <p style={{ ...BASE, fontSize: 14, color: '#6A6E83' }}>Configure from the left panel — changes reflect here live</p>
          </div>
          <div style={{ background: '#ffffff', borderRadius: 16, border: '1px solid #EBECEF', padding: '36px 40px', maxWidth: 520, margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 24, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11, color: '#9A9DAD', background: '#F6F6F8', padding: '3px 9px', borderRadius: 6, fontWeight: 700 }}>{inputSize.toUpperCase()}</span>
              <span style={{ fontSize: 11, color: primary, fontWeight: 700, background: `${primary}12`, padding: '3px 9px', borderRadius: 6, border: `1px solid ${primary}30` }}>{inputState}</span>
              {inputTrailing && <span style={{ fontSize: 11, color: '#6A6E83', background: '#F6F6F8', padding: '3px 9px', borderRadius: 6, fontWeight: 600 }}>icon: {inputTrailing}</span>}
            </div>
            <InputField
              label={inputLabel || 'Label'}
              placeholder={inputPlaceholder || 'Placeholder'}
              value={inputValue}
              onChange={setInputValue}
              helperText={!isInputInvalid ? inputHelper : undefined}
              errorText={isInputInvalid ? inputError : undefined}
              state={inputState}
              size={inputSize}
              required={inputRequired}
              leadingIcon={inputLeading}
              trailingIcon={inputTrailing || undefined}
            />
          </div>
        </div>

      </main>
    </div>
  );
};
