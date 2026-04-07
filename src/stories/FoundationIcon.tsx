import React, { useState, useMemo } from 'react';
import * as LucideIcons from 'lucide-react';

// ─── Font ────────────────────────────────────────────────────────────────────

const font = 'Sarabun, sans-serif';

// ─── Icon Categories ─────────────────────────────────────────────────────────

const ICON_CATEGORIES: { label: string; icons: string[] }[] = [
  {
    label: 'General',
    icons: [
      'Home', 'Settings', 'Search', 'Bell', 'Star', 'Heart', 'Bookmark',
      'Share', 'Download', 'Upload', 'Trash2', 'Edit', 'Eye', 'EyeOff',
      'Copy', 'Clipboard', 'Filter', 'SlidersHorizontal', 'MoreHorizontal',
      'MoreVertical', 'Menu', 'X', 'Check', 'Plus', 'Minus', 'RefreshCw',
      'RotateCcw', 'ZoomIn', 'ZoomOut', 'Maximize', 'Minimize', 'ExternalLink',
      'Link', 'Unlink', 'Pin', 'Flag', 'Tag', 'Tags', 'Hash', 'AtSign',
      'Info', 'HelpCircle', 'AlertCircle', 'CheckCircle', 'XCircle',
    ],
  },
  {
    label: 'Arrows',
    icons: [
      'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight',
      'ArrowUpLeft', 'ArrowUpRight', 'ArrowDownLeft', 'ArrowDownRight',
      'ArrowUpCircle', 'ArrowDownCircle', 'ArrowLeftCircle', 'ArrowRightCircle',
      'ChevronUp', 'ChevronDown', 'ChevronLeft', 'ChevronRight',
      'ChevronsUp', 'ChevronsDown', 'ChevronsLeft', 'ChevronsRight',
      'MoveUp', 'MoveDown', 'MoveLeft', 'MoveRight',
      'TrendingUp', 'TrendingDown', 'CornerUpLeft', 'CornerUpRight',
      'CornerDownLeft', 'CornerDownRight', 'Undo', 'Redo',
    ],
  },
  {
    label: 'Charts',
    icons: [
      'BarChart', 'BarChart2', 'BarChart3', 'BarChart4',
      'LineChart', 'AreaChart', 'PieChart', 'Gauge',
      'Activity', 'TrendingUp', 'TrendingDown',
      'BarChartHorizontal', 'ScatterChart',
    ],
  },
  {
    label: 'Layout',
    icons: [
      'LayoutGrid', 'LayoutList', 'LayoutDashboard', 'LayoutTemplate',
      'Layout', 'Columns', 'Rows', 'Sidebar', 'SidebarOpen', 'SidebarClose',
      'PanelLeft', 'PanelRight', 'PanelTop', 'PanelBottom',
      'Grid', 'Grid2X2', 'Grid3X3', 'List', 'ListOrdered', 'ListChecks',
      'Table', 'Table2', 'Layers', 'Square', 'RectangleHorizontal',
      'Frame', 'Component',
    ],
  },
  {
    label: 'Users',
    icons: [
      'User', 'UserCircle', 'UserCheck', 'UserX', 'UserPlus', 'UserMinus',
      'Users', 'UserCog', 'Contact', 'Contacts', 'PersonStanding',
      'Baby', 'User2', 'UserRound', 'UserRoundCheck', 'UserRoundX',
      'UserRoundPlus', 'UsersRound', 'CircleUser',
    ],
  },
  {
    label: 'Alerts & Feedback',
    icons: [
      'AlertCircle', 'AlertTriangle', 'AlertOctagon', 'Info',
      'CheckCircle', 'CheckCircle2', 'XCircle', 'HelpCircle',
      'Bell', 'BellOff', 'BellRing', 'BellDot',
      'ShieldAlert', 'ShieldCheck', 'ShieldX', 'ShieldOff',
      'Siren', 'Megaphone', 'MessageSquareWarning',
    ],
  },
  {
    label: 'Communication',
    icons: [
      'MessageCircle', 'MessageSquare', 'MessagesSquare', 'Mail',
      'MailOpen', 'MailCheck', 'MailX', 'MailPlus',
      'Send', 'SendHorizontal', 'Inbox', 'Reply', 'ReplyAll',
      'Forward', 'Phone', 'PhoneCall', 'PhoneIncoming', 'PhoneOutgoing',
      'PhoneMissed', 'PhoneOff', 'Video', 'VideoOff', 'Voicemail',
      'Mic', 'MicOff', 'Volume', 'Volume1', 'Volume2', 'VolumeX',
    ],
  },
  {
    label: 'Development',
    icons: [
      'Code', 'Code2', 'CodeXml', 'Terminal', 'Command',
      'Bug', 'Braces', 'Binary', 'Variable', 'Regex',
      'GitBranch', 'GitCommit', 'GitMerge', 'GitPullRequest', 'GitFork',
      'Github', 'Gitlab', 'Package', 'PackageOpen', 'PackageCheck',
      'Webhook', 'Database', 'Server', 'Cloud', 'CloudOff',
    ],
  },
  {
    label: 'Finance & eCommerce',
    icons: [
      'DollarSign', 'CreditCard', 'Wallet', 'Banknote', 'Receipt',
      'ShoppingCart', 'ShoppingBag', 'Store', 'Package', 'Tag',
      'Percent', 'TrendingUp', 'BarChart2', 'PiggyBank',
      'BadgeDollarSign', 'CircleDollarSign', 'Landmark', 'Coins',
      'Bitcoin', 'ArrowRightLeft',
    ],
  },
  {
    label: 'Shapes',
    icons: [
      'Circle', 'Square', 'Triangle', 'Hexagon', 'Octagon', 'Pentagon',
      'Diamond', 'Star', 'Heart', 'Cross', 'Plus',
      'CircleDot', 'SquareDot', 'SquareStack',
    ],
  },
  {
    label: 'Files',
    icons: [
      'File', 'FileText', 'FileCheck', 'FileX', 'FilePlus', 'FileMinus',
      'FileSearch', 'FileCode', 'FileImage', 'FileVideo', 'FileAudio',
      'FileArchive', 'FileSpreadsheet', 'FileJson',
      'Folder', 'FolderOpen', 'FolderPlus', 'FolderMinus', 'FolderX',
      'FolderCheck', 'FolderArchive', 'FolderSearch',
    ],
  },
  {
    label: 'Media & Devices',
    icons: [
      'Smartphone', 'Tablet', 'Laptop', 'Monitor', 'Tv', 'Watch',
      'Camera', 'CameraOff', 'Image', 'Images', 'Video', 'VideoOff',
      'Music', 'Music2', 'Headphones', 'Speaker', 'Radio',
      'Printer', 'Keyboard', 'Mouse', 'Cpu', 'HardDrive', 'Usb',
      'Wifi', 'WifiOff', 'Bluetooth', 'BluetoothOff',
      'Play', 'Pause', 'Stop', 'SkipBack', 'SkipForward',
    ],
  },
  {
    label: 'Security',
    icons: [
      'Lock', 'LockOpen', 'Unlock', 'Key', 'KeyRound',
      'Shield', 'ShieldCheck', 'ShieldAlert', 'ShieldOff', 'ShieldX',
      'Fingerprint', 'Eye', 'EyeOff', 'ScanFace', 'Scan',
      'BadgeCheck', 'Badge', 'UserCheck', 'Ban',
    ],
  },
  {
    label: 'Editor',
    icons: [
      'Bold', 'Italic', 'Underline', 'Strikethrough', 'Heading',
      'Heading1', 'Heading2', 'Heading3', 'List', 'ListOrdered',
      'AlignLeft', 'AlignCenter', 'AlignRight', 'AlignJustify',
      'Indent', 'Outdent', 'Link', 'Unlink', 'Image',
      'Quote', 'Code', 'Highlighter', 'Subscript', 'Superscript',
      'Scissors', 'Clipboard', 'Copy', 'Type',
    ],
  },
  {
    label: 'Images',
    icons: [
      'Image', 'Images', 'ImagePlus', 'ImageMinus', 'ImageOff',
      'Camera', 'CameraOff', 'Aperture', 'Focus', 'Crop',
      'Palette', 'Paintbrush', 'Brush', 'Eraser', 'Pipette',
      'Contrast', 'Sun', 'Sparkles',
    ],
  },
  {
    label: 'Maps & Travel',
    icons: [
      'Map', 'MapPin', 'MapPinOff', 'Navigation', 'Navigation2',
      'Compass', 'Globe', 'Globe2', 'Earth',
      'Plane', 'PlaneLanding', 'PlaneTakeoff', 'Car', 'CarFront',
      'Bus', 'Train', 'Bike', 'Ship', 'Rocket',
      'Hotel', 'Tent', 'Mountain', 'TreePine',
    ],
  },
  {
    label: 'Time',
    icons: [
      'Clock', 'Clock1', 'Clock2', 'Clock3', 'Clock4',
      'Clock5', 'Clock6', 'Clock7', 'Clock8', 'Clock9', 'Clock10',
      'Clock11', 'Clock12', 'Timer', 'TimerOff', 'TimerReset',
      'Calendar', 'CalendarDays', 'CalendarCheck', 'CalendarX',
      'CalendarPlus', 'CalendarMinus', 'CalendarRange', 'CalendarClock',
      'Hourglass', 'AlarmClock', 'AlarmClockOff',
    ],
  },
  {
    label: 'Weather',
    icons: [
      'Sun', 'SunDim', 'SunMedium', 'SunSnow', 'Sunrise', 'Sunset',
      'Moon', 'MoonStar', 'Cloud', 'CloudSun', 'CloudMoon', 'CloudRain',
      'CloudSnow', 'CloudLightning', 'CloudDrizzle', 'CloudFog',
      'CloudHail', 'CloudWind', 'Umbrella', 'Wind', 'Tornado', 'Snowflake',
      'Thermometer', 'Droplets', 'Rainbow',
    ],
  },
  {
    label: 'Education',
    icons: [
      'BookOpen', 'Book', 'BookMarked', 'BookCheck', 'BookX',
      'GraduationCap', 'School', 'University', 'Library', 'Microscope',
      'FlaskConical', 'TestTube', 'Calculator', 'Ruler', 'Pencil',
      'PenLine', 'PenTool', 'Highlighter', 'NotebookPen',
      'Globe', 'Award', 'Trophy', 'Medal',
    ],
  },
];

// ─── Types ──────────────────────────────────────────────────────────────────

export interface FoundationIconProps {
  defaultSize?: number;
  defaultColor?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function getIcon(name: string): React.ElementType | null {
  return (LucideIcons as Record<string, React.ElementType>)[name] ?? null;
}

// ─── Component ───────────────────────────────────────────────────────────────

export const FoundationIcon: React.FC<FoundationIconProps> = ({
  defaultSize = 24,
  defaultColor = '#1B1D22',
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const [iconSize, setIconSize] = useState(defaultSize);
  const [iconColor, setIconColor] = useState(defaultColor);

  // Filter icons based on search query
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ICON_CATEGORIES;
    return ICON_CATEGORIES.map((cat) => ({
      ...cat,
      icons: cat.icons.filter(
        (name) =>
          name.toLowerCase().includes(q) ||
          cat.label.toLowerCase().includes(q)
      ),
    })).filter((cat) => cat.icons.length > 0);
  }, [query]);

  const totalVisible = filtered.reduce((sum, c) => sum + c.icons.length, 0);

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(name).catch(() => {});
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div style={{ fontFamily: font, background: '#f8f8fb', minHeight: '100vh', padding: '32px 40px' }}>
      {/* ── Header ── */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, color: '#1B1D22', fontFamily: font }}>
            Icons
          </h1>
          <span
            style={{
              fontSize: 13,
              fontWeight: 600,
              padding: '3px 10px',
              borderRadius: 8,
              background: '#f0ebfc',
              color: '#6c23c8',
              fontFamily: font,
            }}
          >
            Lucide React
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: '#6a6e83', fontFamily: font }}>
          {totalVisible.toLocaleString()} icons across {filtered.length} categories
        </p>
      </div>

      {/* ── Controls ── */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 32,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {/* Search */}
        <div style={{ position: 'relative', flex: '1 1 300px', maxWidth: 480 }}>
          <span
            style={{
              position: 'absolute',
              left: 14,
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ea3b8',
              display: 'flex',
              alignItems: 'center',
              pointerEvents: 'none',
            }}
          >
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <circle cx={11} cy={11} r={8} />
              <line x1={21} y1={21} x2={16.65} y2={16.65} />
            </svg>
          </span>
          <input
            type="text"
            placeholder="Search icons…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: '100%',
              height: 44,
              paddingLeft: 42,
              paddingRight: 14,
              fontSize: 14,
              fontFamily: font,
              border: '1.5px solid #e3e5ef',
              borderRadius: 10,
              outline: 'none',
              background: '#fff',
              color: '#1B1D22',
              boxSizing: 'border-box',
              transition: 'border-color 0.15s',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = '#7c3aed')}
            onBlur={(e) => (e.currentTarget.style.borderColor = '#e3e5ef')}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              style={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#9ea3b8',
                display: 'flex',
                alignItems: 'center',
                padding: 2,
              }}
            >
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                <line x1={18} y1={6} x2={6} y2={18} />
                <line x1={6} y1={6} x2={18} y2={18} />
              </svg>
            </button>
          )}
        </div>

        {/* Size */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1.5px solid #e3e5ef', borderRadius: 10, padding: '0 14px', height: 44 }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#9ea3b8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 3 21 3 21 9" /><polyline points="9 21 3 21 3 15" />
            <line x1={21} y1={3} x2={14} y2={10} /><line x1={3} y1={21} x2={10} y2={14} />
          </svg>
          <span style={{ fontSize: 13, color: '#6a6e83', fontFamily: font }}>Size</span>
          <input
            type="range"
            min={12}
            max={48}
            step={4}
            value={iconSize}
            onChange={(e) => setIconSize(Number(e.target.value))}
            style={{ width: 80, accentColor: '#7c3aed', cursor: 'pointer' }}
          />
          <span style={{ fontSize: 13, fontWeight: 600, color: '#1B1D22', fontFamily: font, minWidth: 24, textAlign: 'right' }}>
            {iconSize}
          </span>
        </div>

        {/* Color */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: '1.5px solid #e3e5ef', borderRadius: 10, padding: '0 14px', height: 44 }}>
          <svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#9ea3b8" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <circle cx={12} cy={12} r={10} /><circle cx={12} cy={12} r={3} />
          </svg>
          <span style={{ fontSize: 13, color: '#6a6e83', fontFamily: font }}>Color</span>
          <input
            type="color"
            value={iconColor}
            onChange={(e) => setIconColor(e.target.value)}
            style={{ width: 28, height: 28, borderRadius: 6, border: '1.5px solid #e3e5ef', cursor: 'pointer', padding: 2, background: 'none' }}
          />
          <span style={{ fontSize: 12, color: '#6a6e83', fontFamily: font }}>{iconColor}</span>
        </div>
      </div>

      {/* ── No results ── */}
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '80px 0', color: '#9ea3b8' }}>
          <svg width={48} height={48} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: 12, opacity: 0.5 }}>
            <circle cx={11} cy={11} r={8} /><line x1={21} y1={21} x2={16.65} y2={16.65} />
          </svg>
          <p style={{ fontSize: 16, fontWeight: 600, margin: '0 0 4px', fontFamily: font }}>No icons found</p>
          <p style={{ fontSize: 14, margin: 0, fontFamily: font }}>Try a different keyword</p>
        </div>
      )}

      {/* ── Icon categories ── */}
      {filtered.map((category) => (
        <div key={category.label} style={{ marginBottom: 40 }}>
          {/* Category Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 16,
            }}
          >
            <span
              style={{
                display: 'inline-block',
                background: '#7c3aed',
                color: '#fff',
                fontSize: 13,
                fontWeight: 700,
                padding: '4px 14px',
                borderRadius: 20,
                fontFamily: font,
              }}
            >
              {category.label}
            </span>
            <span style={{ fontSize: 13, color: '#9ea3b8', fontFamily: font }}>
              {category.icons.length} icons
            </span>
          </div>

          {/* Icons Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(96px, 1fr))',
              gap: 8,
            }}
          >
            {category.icons.map((iconName) => {
              const Icon = getIcon(iconName);
              if (!Icon) return null;
              const isCopied = copied === iconName;
              return (
                <button
                  key={iconName}
                  onClick={() => handleCopy(iconName)}
                  title={`Click to copy: ${iconName}`}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '14px 8px 10px',
                    background: isCopied ? '#f0ebfc' : '#fff',
                    border: isCopied ? '1.5px solid #7c3aed' : '1.5px solid #e3e5ef',
                    borderRadius: 10,
                    cursor: 'pointer',
                    transition: 'all 0.15s',
                    fontFamily: font,
                    minHeight: 80,
                  }}
                  onMouseEnter={(e) => {
                    if (!isCopied) {
                      e.currentTarget.style.borderColor = '#7c3aed';
                      e.currentTarget.style.background = '#faf8ff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isCopied) {
                      e.currentTarget.style.borderColor = '#e3e5ef';
                      e.currentTarget.style.background = '#fff';
                    }
                  }}
                >
                  {isCopied ? (
                    <svg
                      width={iconSize}
                      height={iconSize}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#7c3aed"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  ) : (
                    <Icon size={iconSize} color={iconColor} strokeWidth={1.8} />
                  )}
                  <span
                    style={{
                      fontSize: 10,
                      color: isCopied ? '#7c3aed' : '#6a6e83',
                      fontWeight: isCopied ? 700 : 400,
                      textAlign: 'center',
                      lineHeight: 1.4,
                      wordBreak: 'break-word',
                      fontFamily: font,
                    }}
                  >
                    {isCopied ? 'Copied!' : iconName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* ── Footer ── */}
      <div
        style={{
          marginTop: 48,
          paddingTop: 24,
          borderTop: '1px solid #e3e5ef',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <span style={{ fontSize: 13, color: '#9ea3b8', fontFamily: font }}>
          Click any icon to copy its name
        </span>
        <a
          href="https://lucide.dev/icons/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontSize: 13, color: '#7c3aed', textDecoration: 'none', fontFamily: font }}
        >
          Browse all Lucide icons →
        </a>
      </div>
    </div>
  );
};
