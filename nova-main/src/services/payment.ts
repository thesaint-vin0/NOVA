import type { CheckoutItem } from '@/types';

/**
 * Payment provider abstraction.
 *
 * The placeholder implementation simulates a successful redirect to a
 * checkout URL. When a real provider (e.g. Stripe) is configured, replace
 * the body of `createCheckoutSession` with a call to your backend or the
 * provider's client SDK.
 */

export interface CheckoutResult {
  success: boolean;
  url?: string;
  message?: string;
}

export class PaymentProvider {
  private provider: string;

  constructor() {
    this.provider = import.meta.env.VITE_PAYMENT_PROVIDER?.toLowerCase().trim() || 'placeholder';
  }

  get isConfigured(): boolean {
    return this.provider !== 'placeholder';
  }

  /**
   * Create a checkout session for the given item.
   * In the placeholder mode this returns a data: URL so the user can see
   * their order summary without a real payment backend.
   */
  async createCheckoutSession(item: CheckoutItem): Promise<CheckoutResult> {
    if (this.provider === 'placeholder') {
      return {
        success: true,
        message:
          'Checkout is a placeholder. Connect a payment provider (e.g. Stripe) to enable real purchases.',
        url: this.buildPlaceholderUrl(item),
      };
    }

    // ── Real provider integration point ───────────────────
    // Example for Stripe once a backend endpoint exists:
    //
    // const res = await fetch('/api/checkout', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(item),
    // });
    // const data = await res.json();
    // return { success: true, url: data.url };

    return {
      success: false,
      message: `Provider "${this.provider}" is not yet implemented.`,
    };
  }

  private buildPlaceholderUrl(item: CheckoutItem): string {
    const summary = [
      `Product: ${item.product}`,
      `Variant: ${item.variant}`,
      `Finish: ${item.finish}`,
      `Storage: ${item.storage}`,
      `Accessories: ${item.accessories}`,
      `Quantity: ${item.quantity}`,
      `Total: $${item.total}`,
      '',
      'This is a demo checkout. No payment will be processed.',
    ].join('\n');

    return `data:text/plain;charset=utf-8,${encodeURIComponent(summary)}`;
  }
}

export const paymentProvider = new PaymentProvider();
