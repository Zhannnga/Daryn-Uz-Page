import React from "react";
import clsx from "../utils/clsx";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
}

const Tabs: React.FC<TabsProps> = ({ items, value, onChange }) => {
  return (
    <div
      role="tablist"
      aria-label="Kategoriyalar"
      className="flex gap-4 overflow-auto"
    >
      {items.map((t) => {
        const active = t.id === value;
        return (
          <button
            key={t.id}
            role="tab"
            aria-selected={active}
            aria-controls={`panel-${t.id}`}
            id={`tab-${t.id}`}
            onClick={() => onChange(t.id)}
            className={clsx(
              "px-4 py-2 rounded-full text-sm whitespace-nowrap focus-ring",
              active ? "text-slate-900" : "text-slate-500 hover:text-slate-600"
            )}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
};

export default Tabs;
