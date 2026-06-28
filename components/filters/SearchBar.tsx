interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({
  value,
  onChange,
}: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="🔍 Kërko produkt..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="border p-3 rounded w-full mb-6"
    />
  );
}