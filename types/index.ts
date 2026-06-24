export type ResourceName = "products" | "customers" | "orders" | "custom-orders" | "materials" | "financials";

export type SelectOption = { label: string; value: string };
export type FieldConfig = {
  key: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea" | "select";
  required?: boolean;
  options?: SelectOption[];
  placeholder?: string;
  readOnly?: boolean;
  step?: string;
};
export type ColumnConfig = { key: string; label: string; format?: "currency" | "date" | "status" | "number" };
