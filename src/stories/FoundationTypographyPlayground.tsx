import React, { useState, useCallback } from 'react';

// ─── Types ──────────────────────────────────────────────────────────────────

type Tab = 'typescale' | 'code';
type CodePlatform = 'css' | 'scss' | 'json';

interface TypeToken {
  token: string;
  label: string;
  size: number;
  lineHeight: number;
  weight: number;
  weightLabel: string;
  category: 'headline' | 'body';
  group: string;
}

// ─── Constants ──────────────────────────────────────────────────────────────

const FONT = 'Sarabun';

const TOKENS: TypeToken[] = [
  // Heading
  { token: 'Heading/H1', label: 'Heading 1', size: 36, lineHeight: 52, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  { token: 'Heading/H2', label: 'Heading 2', size: 28, lineHeight: 40, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  { token: 'Heading/H3', label: 'Heading 3', size: 24, lineHeight: 36, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  { token: 'Heading/H4', label: 'Heading 4', size: 18, lineHeight: 28, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  { token: 'Heading/H5', label: 'Heading 5', size: 16, lineHeight: 24, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  { token: 'Heading/H6', label: 'Heading 6', size: 14, lineHeight: 20, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Heading' },
  // Caption
  { token: 'Caption/C1', label: 'Caption 1', size: 24, lineHeight: 36, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Caption' },
  { token: 'Caption/C2', label: 'Caption 2', size: 18, lineHeight: 26, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Caption' },
  { token: 'Caption/C3', label: 'Caption 3', size: 16, lineHeight: 24, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Caption' },
  { token: 'Caption/C4', label: 'Caption 4', size: 14, lineHeight: 20, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Caption' },
  { token: 'Caption/C5', label: 'Caption 5', size: 12, lineHeight: 18, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Caption' },
  // Label
  { token: 'Label/L1', label: 'Label 1', size: 16, lineHeight: 24, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Label' },
  { token: 'Label/L2', label: 'Label 2', size: 14, lineHeight: 20, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Label' },
  { token: 'Label/L3', label: 'Label 3', size: 12, lineHeight: 18, weight: 700, weightLabel: 'Bold', category: 'headline', group: 'Label' },
  // Body
  { token: 'Body/B1', label: 'Body 1', size: 16, lineHeight: 24, weight: 400, weightLabel: 'Regular', category: 'body', group: 'Body' },
  { token: 'Body/B2', label: 'Body 2', size: 14, lineHeight: 22, weight: 400, weightLabel: 'Regular', category: 'body', group: 'Body' },
  { token: 'Body/B3', label: 'Body 3', size: 12, lineHeight: 18, weight: 400, weightLabel: 'Regular', category: 'body', group: 'Body' },
  // Support
  { token: 'Support/S1', label: 'Support S1', size: 10, lineHeight: 14, weight: 700, weightLabel: 'Bold', category: 'body', group: 'Support' },
  { token: 'Support/S2', label: 'Support S2', size: 10, lineHeight: 14, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Support' },
  // Link Bold
  { token: 'Link/Bold1', label: 'Link Bold 1', size: 16, lineHeight: 24, weight: 700, weightLabel: 'Bold', category: 'body', group: 'Link Bold' },
  { token: 'Link/Bold2', label: 'Link Bold 2', size: 14, lineHeight: 20, weight: 700, weightLabel: 'Bold', category: 'body', group: 'Link Bold' },
  { token: 'Link/Bold3', label: 'Link Bold 3', size: 12, lineHeight: 18, weight: 700, weightLabel: 'Bold', category: 'body', group: 'Link Bold' },
  { token: 'Link/Bold4', label: 'Link Bold 4', size: 10, lineHeight: 14, weight: 700, weightLabel: 'Bold', category: 'body', group: 'Link Bold' },
  // Link Medium
  { token: 'Link/Medium1', label: 'Link Medium 1', size: 16, lineHeight: 24, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Link Medium' },
  { token: 'Link/Medium2', label: 'Link Medium 2', size: 14, lineHeight: 20, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Link Medium' },
  { token: 'Link/Medium3', label: 'Link Medium 3', size: 12, lineHeight: 18, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Link Medium' },
  { token: 'Link/Medium4', label: 'Link Medium 4', size: 10, lineHeight: 14, weight: 500, weightLabel: 'Medium', category: 'body', group: 'Link Medium' },
];

// ─── Code generator ──────────────────────────────────────────────────────────

function toVarName(token: string) {
  return token.toLowerCase().replace(/\//g, '-').replace(/\s+/g, '-');
}

function generateCode(platform: CodePlatform): string {
  if (platform === 'css') {
    return TOKENS.map((t) =>
      [
        `/* ${t.token} */`,
        `.typography-${toVarName(t.token)} {`,
        `  font-family: '${FONT}', system-ui, sans-serif;`,
        `  font-size: ${t.size}px;`,
        `  line-height: ${t.lineHeight}px;`,
        `  font-weight: ${t.weight};`,
        `}`,
      ].join('\n'),
    ).join('\n\n');
  }

  if (platform === 'scss') {
    const vars = TOKENS.map((t) =>
      [
        `// ${t.token}`,
        `$typography-${toVarName(t.token)}: (`,
        `  font-family: unquote("${FONT}"),`,
        `  font-size: ${t.size}px,`,
        `  line-height: ${t.lineHeight}px,`,
        `  font-weight: ${t.weight}`,
        `);`,
      ].join('\n'),
    ).join('\n\n');
    return `// Font: ${FONT}\n\n${vars}`;
  }

  // JSON tokens
  const obj: Record<string, object> = {};
  for (const t of TOKENS) {
    obj[t.token] = {
      fontFamily: FONT,
      fontSize: `${t.size}px`,
      lineHeight: `${t.lineHeight}px`,
      fontWeight: t.weight,
    };
  }
  return JSON.stringify({ typography: obj }, null, 2);
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function FoundationTypographyPlayground() {
  const [tab, setTab] = useState<Tab>('typescale');
  const [codePlatform, setCodePlatform] = useState<CodePlatform>('css');
  const [copied, setCopied] = useState(false);

  const code = generateCode(codePlatform);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [code]);

  // Group tokens
  const groups = TOKENS.reduce<Record<string, TypeToken[]>>((acc, t) => {
    (acc[t.group] = acc[t.group] || []).push(t);
    return acc;
  }, {});

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
        background: '#ffffff',
        overflow: 'hidden',
      }}
    >
      {/* ── Tab bar ── */}
      <div
        style={{
          display: 'flex',
          borderBottom: '1px solid #e5e7eb',
          background: '#ffffff',
          padding: '0 32px',
          flexShrink: 0,
        }}
      >
        {(['typescale', 'code'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '14px 20px',
              border: 'none',
              background: 'none',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: tab === t ? '#111827' : '#9ca3af',
              borderBottom: tab === t ? '2px solid #111827' : '2px solid transparent',
              marginBottom: -1,
              transition: 'color 0.15s',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {t === 'typescale' ? 'Type Scale' : 'Code'}
          </button>
        ))}
      </div>

      {/* ── Content ── */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {tab === 'typescale' ? (
          /* ── TYPE SCALE VIEW ── */
          <div>
            {Object.entries(groups).map(([groupName, tokens]) => (
              <div key={groupName}>
                {/* Group label */}
                <div
                  style={{
                    padding: '8px 32px',
                    background: '#f9fafb',
                    borderBottom: '1px solid #f0f1f4',
                    borderTop: '1px solid #f0f1f4',
                    fontSize: 10,
                    fontWeight: 800,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: '#9ca3af',
                  }}
                >
                  {groupName}
                </div>

                {tokens.map((t, idx) => (
                  <div
                    key={t.token}
                    style={{
                      padding: '20px 32px 16px',
                      borderBottom: '1px solid #f0f1f4',
                    }}
                  >
                    {/* Preview text */}
                    <div
                      style={{
                        fontFamily: `'${FONT}', system-ui, sans-serif`,
                        fontSize: t.size,
                        lineHeight: `${t.lineHeight}px`,
                        fontWeight: t.weight,
                        color: '#111827',
                        marginBottom: 10,
                      }}
                    >
                      {t.label}
                    </div>

                    {/* Metadata */}
                    <div
                      style={{
                        display: 'flex',
                        gap: 32,
                        borderTop: '1px solid #f3f4f6',
                        paddingTop: 8,
                      }}
                    >
                      {[
                        { label: 'Font', value: FONT },
                        { label: 'Weight', value: t.weightLabel },
                        { label: 'Size', value: `${t.size}px` },
                        { label: 'Line Height', value: `${t.lineHeight}px` },
                        { label: 'Token', value: t.token },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          {idx === 0 && (
                            <div
                              style={{
                                fontSize: 10,
                                fontWeight: 600,
                                letterSpacing: '0.06em',
                                textTransform: 'uppercase',
                                color: '#9ca3af',
                                marginBottom: 2,
                              }}
                            >
                              {label}
                            </div>
                          )}
                          <div
                            style={{
                              fontSize: 12,
                              color: label === 'Token' ? '#6b7280' : '#374151',
                              fontWeight: label === 'Token' ? 600 : 400,
                              fontFamily:
                                label === 'Token'
                                  ? `'SFMono-Regular', Consolas, monospace`
                                  : 'system-ui, sans-serif',
                            }}
                          >
                            {value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          /* ── CODE VIEW ── */
          <div style={{ padding: '24px 32px' }}>
            {/* Platform selector + copy */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
              <div style={{ position: 'relative' }}>
                <select
                  value={codePlatform}
                  onChange={(e) => setCodePlatform(e.target.value as CodePlatform)}
                  style={{
                    appearance: 'none',
                    border: '1px solid #d1d5db',
                    borderRadius: 8,
                    padding: '8px 32px 8px 12px',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#374151',
                    background: '#f9fafb',
                    cursor: 'pointer',
                    fontFamily: 'system-ui, sans-serif',
                    outline: 'none',
                  }}
                >
                  <option value="css">Web (.css)</option>
                  <option value="scss">Web (.scss)</option>
                  <option value="json">Tokens (.json)</option>
                </select>
                <div
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    pointerEvents: 'none',
                    color: '#6b7280',
                    fontSize: 9,
                  }}
                >
                  ▼
                </div>
              </div>

              <button
                onClick={handleCopy}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 14px',
                  borderRadius: 8,
                  border: '1px solid #d1d5db',
                  background: copied ? '#d1fae5' : '#f9fafb',
                  color: copied ? '#065f46' : '#374151',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                  fontFamily: 'system-ui, sans-serif',
                }}
              >
                {copied ? '✓ Copied!' : '⎘ Copy'}
              </button>

              <div style={{ fontSize: 13, color: '#9ca3af', fontFamily: 'system-ui, sans-serif' }}>
                Font: <strong style={{ color: '#374151' }}>{FONT}</strong>
              </div>
            </div>

            {/* Code block */}
            <pre
              style={{
                background: '#1e1e2e',
                color: '#cdd6f4',
                borderRadius: 12,
                padding: '24px',
                fontSize: 12.5,
                lineHeight: '20px',
                overflow: 'auto',
                fontFamily: `'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace`,
                margin: 0,
                border: '1px solid #2a2a3e',
                whiteSpace: 'pre',
              }}
            >
              {code}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
