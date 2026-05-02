type Props = {
  value: number;
  color?: string;
};

export function TotalValue({ value, color = "#0f172a" }: Props) {
  return (
    <span
      className="inline-flex min-w-[48px] justify-center rounded-lg 
                 bg-white px-3 py-1 text-sm font-semibold"
      style={{
        color,
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.06)",
      }}
    >
      {value}
    </span>
  );
}