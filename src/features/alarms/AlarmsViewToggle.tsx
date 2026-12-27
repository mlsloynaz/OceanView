import { NavLink } from "react-router-dom";
import { cn } from "@/shared/lib/cn";
import { alarmsLearningPath, alarmsPath } from "./lib/alarm-routes";

const BTN = "rounded px-3 py-1.5 text-[11px] font-medium transition-colors";

export function AlarmsViewToggle() {
  return (
    <div
      className="inline-flex gap-0.5 rounded-md border border-ocean-mid/40 bg-ocean-deep/30 p-0.5"
      role="group"
      aria-label="Alarms view"
    >
      <NavLink
        to={alarmsPath()}
        end
        className={({ isActive }) =>
          cn(BTN, isActive ? "bg-ocean-teal text-ocean-deep shadow-sm" : "text-ocean-sand hover:text-ocean-foam")
        }
      >
        Grid
      </NavLink>
      <NavLink
        to={alarmsLearningPath()}
        className={({ isActive }) =>
          cn(BTN, isActive ? "bg-ocean-teal text-ocean-deep shadow-sm" : "text-ocean-sand hover:text-ocean-foam")
        }
      >
        Learning
      </NavLink>
    </div>
  );
}
