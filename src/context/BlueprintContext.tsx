"use client";

import React, { createContext, useContext, useState, useCallback } from "react";

interface BlueprintContextType {
  isBlueprint: boolean;
  toggleBlueprint: () => void;
}

const BlueprintContext = createContext<BlueprintContextType>({
  isBlueprint: false,
  toggleBlueprint: () => {},
});

export function BlueprintProvider({ children }: { children: React.ReactNode }) {
  const [isBlueprint, setIsBlueprint] = useState(false);

  const toggleBlueprint = useCallback(() => {
    setIsBlueprint((prev) => !prev);
    // Add/remove blueprint class on documentElement for global CSS overrides
    document.documentElement.classList.toggle("blueprint-mode");
  }, []);

  return (
    <BlueprintContext.Provider value={{ isBlueprint, toggleBlueprint }}>
      {children}
    </BlueprintContext.Provider>
  );
}

export function useBlueprint() {
  return useContext(BlueprintContext);
}
