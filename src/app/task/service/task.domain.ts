export interface SelectOption {
  label: string;
  value: string;
}

export class UserInfo {
  id?: number;
  userName!: string;
  password?: string;
  category!: UserCategory;
  email!: string;
  mobileNo!: string;
  userPhoto?: File | string | null;
  userPhotoName?: string | null;
  userPhotoUrl?: string;
  active?: boolean;
}

export type UserPayload = Omit<UserInfo, "userPhoto"> & {
  userPhoto: string | null;
};

export enum UserCategory {
  SCRUM_MASTER = 'SCRUM MASTER',
  TEAM_MEMBER = 'TEAM MEMBER',
  PRODUCT_OWNER = 'PRODUCT OWNER',
  VIEWER = 'VIEWER'
}

export const USER_CATEGORY: SelectOption[] = [
  { label: "Select user type", value: "" },
  { label: "SCRUM_MASTER", value: "SCRUM_MASTER" },
  { label: "TEAM_MEMBER", value: "TEAM_MEMBER" },
  { label: "PRODUCT_OWNER", value: "PRODUCT_OWNER" },
  { label: "VIEWER", value: "VIEWER" }
];
export const USER_STATUS: SelectOption[] = [
  { label: "Active", value: "true" },
  { label: "Inactive", value: "false" }
];

export const TASK_LIST_DATA = {
  CLIENT: [
    { label: "All Client", value: "" },
    { label: "AIBPLC", value: "AIBPLC" },
    { label: "CBPLC", value: "CBPLC" },
    { label: "MTBPLC", value: "MTBPLC" },
    { label: "NCCPLC", value: "NCCPLC" },
    { label: "GIBPLC", value: "GIBPLC" },
    { label: "AGBPLC", value: "AGBPLC" },
    { label: "DBBPLC", value: "DBBPLC" },
  ] as SelectOption[],

  SPRINT_LIST: [
    { label: "All Sprint", value: "" },
    { label: "2026-12", value: "2026-12" },
    { label: "2026-11", value: "2026-11" },
    { label: "2026-10", value: "2026-10" },
    { label: "2026-09", value: "2026-09" },
    { label: "2026-08", value: "2026-08" },
    { label: "2026-07", value: "2026-07" },
    { label: "2026-06", value: "2026-06" },
    { label: "2026-05", value: "2026-05" },
    { label: "2026-04", value: "2026-04" },
    { label: "2026-03", value: "2026-03" },
    { label: "2026-02", value: "2026-02" },
    { label: "2026-01", value: "2026-01" },
  ] as SelectOption[],

  PRIORITY: [
    { label: "All Priorities", value: "" },
    { label: "Low", value: "LOW" },
    { label: "Normal", value: "NORMAL" },
    { label: "High", value: "HIGH" },
    { label: "Critical", value: "CRITICAL" },
  ] as SelectOption[],

  DEVELOPER: [
    { label: "Select Person", value: "" },
    { label: "mahram", value: "mahram" },
    { label: "maherul", value: "maherul" },
    { label: "yakub", value: "yakub" },
    { label: "arman", value: "arman" },
    { label: "arman", value: "arman" },
    { label: "raktim", value: "raktim" },
  ] as SelectOption[],

  DEV_STATUS: [
    { label: "Dev. Status", value: "" },
    { label: "Pending", value: "PENDING" },
    { label: "In Progress", value: "IN_PROGRESS" },
    { label: "On Hold", value: "ON_HOLD" },
    { label: "Completed", value: "COMPLETED" },
  ] as SelectOption[],

  DELIVERY_STATUS: [
    { label: "Delivery Status", value: "" },
    { label: "Pending", value: "PENDING" },
    { label: "Delivered", value: "DELIVERED" },
    { label: "Delayed", value: "DELAYED" },
  ] as SelectOption[],
};
