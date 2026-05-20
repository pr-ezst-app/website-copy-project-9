import { Page } from "@/pages/Index";
import Icon from "@/components/ui/icon";

interface Props {
  page: Page;
  navigate: (p: Page) => void;
}

const items = [
  { id: "home", label: "Home", icon: "House" },
  { id: "services", label: "Services", icon: "Grid3x3" },
  { id: "request", label: "Order", icon: "PlusCircle" },
  { id: "workers", label: "Workers", icon: "Users" },
] as const;

export default function BottomNav({ page, navigate }: Props) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-50 nav-blur border-t border-gray-100 px-2 py-2">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const active = page === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.id as Page)}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-2xl transition-all duration-200 ${
                active ? "bg-brand-blue-50" : "hover:bg-gray-50"
              }`}
            >
              <Icon
                name={item.icon}
                size={22}
                className={active ? "text-brand-blue" : "text-gray-400"}
              />
              <span
                className={`text-[10px] font-semibold ${
                  active ? "text-brand-blue" : "text-gray-400"
                }`}
              >
                {item.label}
              </span>
              {active && (
                <span className="w-1 h-1 rounded-full bg-brand-blue mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
