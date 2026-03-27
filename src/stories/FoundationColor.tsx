export interface FoundationColorProps {
  name: string;
  value: string;
  contrast: string;
  note: string;
  opacityInfo?: string;
  isMainColor?: boolean;
}

const checkerPattern = {
  backgroundImage:
    'linear-gradient(45deg, rgba(106,110,131,0.2) 25%, transparent 25%), linear-gradient(-45deg, rgba(106,110,131,0.2) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(106,110,131,0.2) 75%), linear-gradient(-45deg, transparent 75%, rgba(106,110,131,0.2) 75%)',
  backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
  backgroundSize: '20px 20px',
  opacity: 0.1,
};

export const FoundationColor = ({
  name,
  value,
  contrast,
  note,
  opacityInfo,
  isMainColor = false,
}: FoundationColorProps) => {
  const parsedOpacityPercent = opacityInfo ? Number.parseFloat(opacityInfo) : 100;
  const showChecker = Number.isFinite(parsedOpacityPercent) && parsedOpacityPercent !== 100;

  return (
    <div
      style={{
        width: 432,
        border: '1px solid #ebecef',
        borderRadius: 4,
        overflow: 'hidden',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        position: 'relative',
        background: '#ffffff',
      }}
    >
      <div style={{ position: 'relative', height: 101, background: value }}>
        {showChecker ? <div style={{ ...checkerPattern, position: 'absolute', inset: 0 }} /> : null}
      </div>
      <div style={{ padding: 12, display: 'grid', gap: 4 }}>
        <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 700 }}>{name}</div>
        <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 500 }}>{value.toLowerCase()}</div>
        <div style={{ fontSize: 14, lineHeight: '22px', color: '#6a6e83' }}>
          {isMainColor ? <div>{note}</div> : null}
          {opacityInfo ? <div>Opacity usage: {opacityInfo}</div> : null}
        </div>
      </div>
      {isMainColor ? (
        <div
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            fontSize: 12,
            lineHeight: '18px',
            padding: '2px 8px',
            borderRadius: 999,
            border: '1px solid #ebecef',
            background: '#fcf3c4',
            fontWeight: 600,
          }}
        >
          Main Color
        </div>
      ) : null}
    </div>
  );
};
