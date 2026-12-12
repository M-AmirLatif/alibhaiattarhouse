"use client";

import React, { createContext, useContext, useState } from "react";
import { usePathname } from "next/navigation";

interface AdminModeContextValue {
  isAdmin: boolean;
  setIsAdmin: (value: boolean) => void;
  isAdminRoute: boolean;
}

const AdminModeContext = createContext<AdminModeContextValue>({
  isAdmin: false,
  setIsAdmin: () => {},
  isAdminRoute: false,
});

export function AdminModeProvider({
  initialIsAdmin,
  children,
}: {
  initialIsAdmin: boolean;
  children: React.ReactNode;
}) {
  const [isAdmin, setIsAdmin] = useState(initialIsAdmin);
  const pathname = usePathname();
  const isAdminRoute = Boolean(pathname?.startsWith("/admin"));

  return (
    <AdminModeContext.Provider value={{ isAdmin, setIsAdmin, isAdminRoute }}>
      {children}
    </AdminModeContext.Provider>
  );
}

export function useAdminMode() {
  return useContext(AdminModeContext);
}
