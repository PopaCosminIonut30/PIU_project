import { createContext, useContext, ReactNode } from "react";

type Page = "home" | "booking" | "pricing" | "dashboard" | "defects" | "map" | "reviews" | "resources" | "consumables";

interface NavigationContextType {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}

interface NavigationProviderProps {
  children: ReactNode;
  value: NavigationContextType;
}

export function NavigationProvider({ children, value }: NavigationProviderProps) {
  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}