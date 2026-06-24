import type { SelectOption } from "@/types";

export const cn = (...classes: Array<string | false | null | undefined>) => classes.filter(Boolean).join(" ");

export const formatRupiah = (value: number | string | null | undefined) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(Number(value ?? 0));

export const formatDate = (value: string | Date | null | undefined) => {
  if (!value) return "-";
  return new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
};

export const isoDate = (value: string | Date | null | undefined) => value ? new Date(value).toISOString().slice(0, 10) : "";

export const labelize = (value: string | null | undefined) => (value ?? "").replaceAll("_", " ").split(" ").map((part) => part.charAt(0) + part.slice(1).toLowerCase()).join(" ");

export const toPlain = <T>(data: T): T => JSON.parse(JSON.stringify(data));

export const getByPath = (object: Record<string, unknown>, path: string) => path.split(".").reduce<unknown>((value, key) => (value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined), object);

export const optionSet = (values: string[]): SelectOption[] => values.map((value) => ({ value, label: labelize(value) }));
