import { Navigate } from "react-router-dom";
import { alarmsPath } from "./lib/alarm-routes";

/** Old alarm tabs land on the grid page. */
export function AlarmsRedirect() {
  return <Navigate to={alarmsPath()} replace />;
}
