export const ChipList = ({ items, label }: { items: string[]; label: string }) => (
  <ul aria-label={label} className="flex flex-wrap gap-1.5">
    {items.map((item) => (
      <li key={item} className="chip">
        {item}
      </li>
    ))}
  </ul>
);
