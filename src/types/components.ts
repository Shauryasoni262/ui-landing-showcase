/** Standard size scale used across components. */
export type Size = "sm" | "md" | "lg";

/** Extended size scale for components that support extra-large. */
export type SizeExtended = Size | "xl";

/** Button visual variants. */
export type ButtonVariant =
  | "primary"
  | "secondary"
  | "accent"
  | "danger"
  | "outline"
  | "ghost";

/** Badge visual variants. */
export type BadgeVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning";

/** Card visual variants. */
export type CardVariant = "default" | "outlined" | "elevated";
