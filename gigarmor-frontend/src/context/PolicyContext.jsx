import { createContext, useContext, useMemo, useState } from "react";
import { zones } from "../utils/constants";

const PolicyContext = createContext(null);

export function PolicyProvider({ children }) {
  const [selectedZone, setSelectedZone] = useState(zones[1]);
  const value = useMemo(() => ({ selectedZone, setSelectedZone }), [selectedZone]);
  return <PolicyContext.Provider value={value}>{children}</PolicyContext.Provider>;
}

export const usePolicy = () => useContext(PolicyContext);
