import { ChevronRight, type LucideIcon } from "lucide-react";

type Category = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export default function HomePanel({categories, onSelectPanel}: {categories: Category[]; onSelectPanel: (id: string) => void}) {

  return (
    <div className="w-full text-white">
      <header className="px-8 py-6">
        <h1 className="text-2xl font-medium">Home</h1>

        <p className="mt-2 text-sm text-white/40">
          Manage your Arule OS experience.
        </p>
      </header>

      <div className="divide-y divide-white/5">
        {categories.map(({ id, name, description, icon: Icon }) => (
          <button
            key={id}
            type="button"
            className="group flex w-full items-center gap-5 px-8 py-5 text-left transition-colors hover:bg-white/5"
            onClick={() => onSelectPanel(id)}>
            <Icon
              size={23}
              strokeWidth={1.5}
              className="shrink-0 text-white/60 transition-colors group-hover:text-emerald-400"/>

            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-medium">{name}</h2>

              <p className="mt-1 text-xs text-white/40">
                {description}
              </p>
            </div>

            <ChevronRight
              size={18}
              className="shrink-0 text-white/20 group-hover:text-white/60"/>
          </button>
        ))}
      </div>
    </div>
  );
}