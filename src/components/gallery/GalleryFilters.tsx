interface Props {
  options: string[];
  actif: string;
  onChange: (v: string) => void;
}

export default function GalleryFilters({ options, actif, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3" role="group" aria-label="Filtrer par catégorie">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={o === actif}
          onClick={() => onChange(o)}
          className={`rounded-full border border-encre px-5 py-2 transition-colors ${o === actif ? "bg-encre text-pierre" : ""}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
