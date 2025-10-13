export interface Record {
  id?: string;
  title?: string;
  priority?: "low" | "medium" | "high";
}

export interface LoginPayload {
  email?: string;
  password?: string;
}
