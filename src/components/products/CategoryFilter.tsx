import { CATEGORIES } from "../../data/seedData";

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

export function CategoryFilter({ selected, onSelect }: CategoryFilterProps) {
  return (
    <div
      role="group"
      aria-label="Filter products by category"
      className="flex flex-wrap gap-2"
    >
      {CATEGORIES.map((category) => {
        const active = selected === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            aria-pressed={active}
            className={`min-h-[38px] rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 ${
              active
                ? "bg-primary-soft text-primary ring-1 ring-inset ring-primary/30"
                : "border border-border bg-surface text-muted hover:border-primary/30 hover:text-ink"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
