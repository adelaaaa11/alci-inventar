interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

const categories = [
  "Të gjitha",
  "Allçi",
  "Bojra",
  "Kuti",
  "Qese",
  "Stickera",
  "Figurina",
];

export default function CategoryFilter({
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((kat) => (
        <button
          key={kat}
          onClick={() => onSelect(kat)}
          className={`px-3 py-2 rounded ${
            selected === kat
              ? "bg-blue-600 text-white"
              : "bg-gray-200"
          }`}
        >
          {kat}
        </button>
      ))}
    </div>
  );
}
