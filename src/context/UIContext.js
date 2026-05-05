import { createContext, useContext, useState } from 'react';

const UIContext = createContext(null);

export const UIProvider = ({ children }) => {
  const [isCartOpen, setIsCartOpen]       = useState(false);
  const [isMobileMenuOpen, setMobile]     = useState(false);
  const [isSearchOpen, setSearch]         = useState(false);
  const [sizeGuideOpen, setSizeGuide]     = useState(false);
  const [activeRegion, setActiveRegion]   = useState('UK');

  return (
    <UIContext.Provider value={{
      isCartOpen,
      isMobileMenuOpen,
      isSearchOpen,
      sizeGuideOpen,
      activeRegion,
      setActiveRegion,
      openCart:       () => setIsCartOpen(true),
      closeCart:      () => setIsCartOpen(false),
      toggleCart:     () => setIsCartOpen(p => !p),
      openMobileMenu: () => setMobile(true),
      closeMobileMenu:() => setMobile(false),
      openSearch:     () => setSearch(true),
      closeSearch:    () => setSearch(false),
      openSizeGuide:  () => setSizeGuide(true),
      closeSizeGuide: () => setSizeGuide(false),
    }}>
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
};
