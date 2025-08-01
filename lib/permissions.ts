export const USER_PERMISSIONS = [
  "view_subscription",
  "make_payments",
  "contact_support",
  "view_history",
  "manage_profile",
] as const;

export const ADMIN_PERMISSIONS = [
  "manage_users",
  "manage_billing",
  "view_reports",
] as const;

export type UserPermission = (typeof USER_PERMISSIONS)[number];
export type AdminPermission = (typeof ADMIN_PERMISSIONS)[number];
