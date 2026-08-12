"use client";

type FilterChipProps = {
  title: string;
  selected: boolean;
  onPress: () => void;
};

export default function FilterChip({
  title,
  selected,
  onPress,
}: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      className={`chip${selected ? " chip-selected" : ""}`}
      aria-pressed={selected}
    >
      {title}
    </button>
  );
}
