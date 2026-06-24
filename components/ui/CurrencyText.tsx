import { formatRupiah } from "@/lib/utils";
export function CurrencyText({ value }: { value: string | number | null | undefined }) { return <>{formatRupiah(value)}</>; }
