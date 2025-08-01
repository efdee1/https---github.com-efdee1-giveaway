// components/useClaimedGiveaways.ts
import React, { createContext, useContext, useState } from 'react';

export interface GiveawayItem {
  id: number;
  title: string;
  description: string;
}

interface ClaimedGiveawaysContextType {
  claimed: GiveawayItem[];
  addClaimed: (item: GiveawayItem) => void;
}

const ClaimedGiveawaysContext = createContext<ClaimedGiveawaysContextType | null>(null);

export const ClaimedGiveawaysProvider = ({ children }: { children: React.ReactNode }) => {
  const [claimed, setClaimed] = useState<GiveawayItem[]>([]);

  const addClaimed = (item: GiveawayItem) => {
    setClaimed((prev) => {
      if (prev.some((i) => i.id === item.id)) return prev;
      return [...prev, item];
    });
  };

  return (
    <ClaimedGiveawaysContext.Provider value={{ claimed, addClaimed }}>
      {children}
    </ClaimedGiveawaysContext.Provider>
  );
};

export const useClaimedGiveaways = () => {
  const context = useContext(ClaimedGiveawaysContext);
  if (!context) {
    throw new Error('useClaimedGiveaways must be used within a ClaimedGiveawaysProvider');
  }
  return context;
};
