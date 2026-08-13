import type {
  ModelId,
  FinishId,
  StorageId,
  ProtectionId,
  PricingBreakdown,
} from '@/types';
import { MODELS, FINISHES, STORAGE, PROTECTION } from '@/lib/constants';

export function getPricingBreakdown(
  model: ModelId,
  finish: FinishId,
  storage: StorageId,
  protection: ProtectionId,
): PricingBreakdown {
  const m = MODELS.find((x) => x.id === model)!;
  const f = FINISHES.find((x) => x.id === finish)!;
  const s = STORAGE.find((x) => x.id === storage)!;
  const p = PROTECTION.find((x) => x.id === protection)!;

  return {
    model: m,
    finish: f,
    storage: s,
    protection: p,
    total: m.price + f.price + s.price + p.price,
  };
}

export function formatPrice(n: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function getModel(id: ModelId) {
  return MODELS.find((m) => m.id === id)!;
}

export function getFinish(id: FinishId) {
  return FINISHES.find((f) => f.id === id)!;
}
