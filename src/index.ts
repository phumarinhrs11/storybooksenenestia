// ─── Senestia Design System — Public API ─────────────────────────────────────
//
//  import { Badge, InputField, tokens } from '@senestia/ui'
//
// ─────────────────────────────────────────────────────────────────────────────

// ── Components ────────────────────────────────────────────────────────────────
export { Badge } from './stories/Badge';
export { InputField } from './stories/InputField';

// ── Component types ───────────────────────────────────────────────────────────
export type { BadgeProps, BadgeColor, BadgeSize, BadgeType } from './stories/Badge';
export type {
  InputFieldProps,
  InputFieldState,
  InputFieldSize,
  InputFieldTrailingIcon,
  InputFieldCounter,
} from './stories/InputField';

// ── Design Tokens ─────────────────────────────────────────────────────────────
export {
  // Colors
  grayNeutral,
  status,
  ciPrimary,
  oePrimary,
  interactive,
  // Spacing
  padding,
  radius,
  // Typography
  font,
} from './stories/tokens';

// ── Tokens namespace (for tree-shaking friendly usage) ────────────────────────
import * as _tokens from './stories/tokens';
export const tokens = _tokens;
