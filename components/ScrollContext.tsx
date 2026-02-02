import React, { createContext, useContext, RefObject } from 'react';

interface ScrollContextType {
  scrollContainerRef: RefObject<HTMLElement | null>;
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined);

export const ScrollProvider: React.FC<{ children: React.ReactNode, containerRef: RefObject<HTMLElement | null> }> = ({ children, containerRef }) => {
  return (
    <ScrollContext.Provider value={{ scrollContainerRef: containerRef }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScrollContext = () => {
  const context = useContext(ScrollContext);
  if (!context) {
    // Fallback if used outside provider, though we should avoid this.
    // We return a dummy ref object to prevent crashing, but animation won't scroll-link correctly without provider.
    return { scrollContainerRef: { current: null } as RefObject<HTMLElement> };
  }
  return context;
};