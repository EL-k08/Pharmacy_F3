import React, { createContext, useContext, useEffect, useState } from 'react';

const STORAGE_KEY = 'taft_mini_characters';

interface MiniCharacterContextValue {
  showMiniCharacters: boolean;
  setShowMiniCharacters: (value: boolean) => void;
  toggleMiniCharacters: () => void;
}

const MiniCharacterContext = createContext<MiniCharacterContextValue>({
  showMiniCharacters: true,
  setShowMiniCharacters: () => {},
  toggleMiniCharacters: () => {},
});

export const MiniCharacterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showMiniCharacters, setShowMiniCharacters] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'false') return false;
      return true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(showMiniCharacters));
    } catch {
      // Ignore storage quota / privacy errors
    }
  }, [showMiniCharacters]);

  const toggleMiniCharacters = () => setShowMiniCharacters((prev) => !prev);

  return (
    <MiniCharacterContext.Provider
      value={{
        showMiniCharacters,
        setShowMiniCharacters,
        toggleMiniCharacters,
      }}
    >
      {children}
    </MiniCharacterContext.Provider>
  );
};

export const useMiniCharacters = () => useContext(MiniCharacterContext);
