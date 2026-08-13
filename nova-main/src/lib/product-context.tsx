import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import type {
  ModelId,
  FinishId,
  StorageId,
  ProtectionId,
  HotspotId,
} from '@/types';
import { getPricingBreakdown } from '@/utils/pricing';
import { track } from '@/services/analytics';

interface ProductContextValue {
  model: ModelId;
  finish: FinishId;
  storage: StorageId;
  protection: ProtectionId;
  setModel: (m: ModelId) => void;
  setFinish: (f: FinishId) => void;
  setStorage: (s: StorageId) => void;
  setProtection: (p: ProtectionId) => void;
  breakdown: ReturnType<typeof getPricingBreakdown>;
  activeHotspot: HotspotId | null;
  setActiveHotspot: (h: HotspotId | null) => void;
}

const ProductContext = createContext<ProductContextValue | null>(null);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [model, setModelState] = useState<ModelId>('nova-one-pro');
  const [finish, setFinishState] = useState<FinishId>('obsidian');
  const [storage, setStorageState] = useState<StorageId>('256gb');
  const [protection, setProtectionState] = useState<ProtectionId>('none');
  const [activeHotspot, setActiveHotspot] = useState<HotspotId | null>(null);

  const setModel = useCallback((m: ModelId) => {
    setModelState(m);
    track('pricing_model_selected', { model: m });
  }, []);

  const setFinish = useCallback((f: FinishId) => {
    setFinishState(f);
    track('pricing_finish_selected', { finish: f });
  }, []);

  const setStorage = useCallback((s: StorageId) => {
    setStorageState(s);
    track('pricing_storage_selected', { storage: s });
  }, []);

  const setProtection = useCallback((p: ProtectionId) => {
    setProtectionState(p);
    track('pricing_protection_selected', { protection: p });
  }, []);

  const breakdown = getPricingBreakdown(model, finish, storage, protection);

  return (
    <ProductContext.Provider
      value={{
        model,
        finish,
        storage,
        protection,
        setModel,
        setFinish,
        setStorage,
        setProtection,
        breakdown,
        activeHotspot,
        setActiveHotspot,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct(): ProductContextValue {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProduct must be used within ProductProvider');
  return ctx;
}
