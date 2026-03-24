import { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'wouter';

declare global {
  interface Window {
    Paddle?: any;
  }
}

interface PaddleConfig {
  clientToken: string;
  priceId: string;
  env: string;
}

let cachedConfig: PaddleConfig | null = null;
let configPromise: Promise<PaddleConfig> | null = null;

function fetchPaddleConfig(): Promise<PaddleConfig> {
  if (cachedConfig) return Promise.resolve(cachedConfig);
  if (configPromise) return configPromise;

  configPromise = fetch('/api/config')
    .then((res) => res.json())
    .then((data) => {
      cachedConfig = {
        clientToken: data.paddleClientToken ?? '',
        priceId: data.paddlePriceId ?? '',
        env: data.paddleEnv ?? 'sandbox',
      };
      return cachedConfig;
    })
    .catch(() => {
      cachedConfig = { clientToken: '', priceId: '', env: 'sandbox' };
      return cachedConfig;
    });

  return configPromise;
}

export function usePaddleCheckout() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    let cancelled = false;

    fetchPaddleConfig().then((config) => {
      if (cancelled) return;

      if (document.querySelector('#paddle-script')) {
        setIsLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.id = 'paddle-script';
      script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      script.onload = () => {
        if (!window.Paddle || cancelled) return;

        if (config.env === 'sandbox') {
          window.Paddle.Environment.set('sandbox');
        }

        if (config.clientToken && config.clientToken !== '') {
          window.Paddle.Initialize({
            token: config.clientToken,
            eventCallback(data: any) {
              if (data.name === 'checkout.completed') {
                const transactionId = data.data?.transaction_id;
                if (transactionId) {
                  setLocation(`/download/${transactionId}`);
                }
              }
              if (data.name === 'checkout.error') {
                console.error('[Paddle] Checkout error:', JSON.stringify(data));
              }
            },
          });
        }

        if (!cancelled) {
          setIsLoaded(true);
        }
      };
      document.head.appendChild(script);
    });

    return () => {
      cancelled = true;
    };
  }, [setLocation]);

  const openCheckout = useCallback(() => {
    if (!window.Paddle) {
      alert('Payment system is loading, please try again in a moment.');
      return;
    }

    fetchPaddleConfig().then((config) => {
      if (!config.priceId) {
        alert('Checkout is not configured yet. Please contact the store owner.');
        return;
      }

      window.Paddle.Checkout.open({
        items: [{ priceId: config.priceId, quantity: 1 }],
      });
    });
  }, []);

  return { openCheckout, isLoaded };
}
