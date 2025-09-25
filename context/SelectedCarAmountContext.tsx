"use client";

import React, { createContext, useState } from "react";

export const SelectedCarAmountContext = createContext<any>(null);

export const SelectedCarAmountProvider = ({ children }: { children: React.ReactNode }) => {
  const [carAmount, setCarAmount] = useState<number | null>(null);

  return (
    <SelectedCarAmountContext.Provider value={{ carAmount, setCarAmount }}>
      {children}
    </SelectedCarAmountContext.Provider>
  );
};
