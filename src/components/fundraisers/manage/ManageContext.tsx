"use client";

import { createContext, useContext } from "react";

export type Fundraiser = Record<string, any>;

type ManageCtx = {
  id: string;
  fundraiser: Fundraiser;
};

const Ctx = createContext<ManageCtx | null>(null);

export function ManageProvider({
  value,
  children,
}: {
  value: ManageCtx;
  children: React.ReactNode;
}) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useManage() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useManage must be used within ManageProvider");
  return v;
}
