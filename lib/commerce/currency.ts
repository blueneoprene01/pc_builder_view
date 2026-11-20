import type { PcComponent } from "@/lib/compatibility/component-schema";

export const supportedCurrencies = ["INR", "USD", "CAD"] as const;
export type SupportedCurrency = (typeof supportedCurrencies)[number];

const currencyConfig: Record<
  SupportedCurrency,
  { locale: string; usdRate: number; amazonOrigin: string; label: string }
> = {
  INR: {
    locale: "en-IN",
    usdRate: 83,
    amazonOrigin: "https://www.amazon.in",
    label: "INR · ₹",
  },
  USD: {
    locale: "en-US",
    usdRate: 1,
    amazonOrigin: "https://www.amazon.com",
    label: "USD · $",
  },
  CAD: {
    locale: "en-CA",
    usdRate: 1.35,
    amazonOrigin: "https://www.amazon.ca",
    label: "CAD · C$",
  },
};

const currencyFormatters = new Map(
  supportedCurrencies.map((currency) => {
    const config = currencyConfig[currency];
    return [
      currency,
      new Intl.NumberFormat(config.locale, {
        style: "currency",
        currency,
        maximumFractionDigits: 0,
      }),
    ] as const;
  }),
);

export function convertUsd(value: number, currency: SupportedCurrency) {
  return value * currencyConfig[currency].usdRate;
}

export function formatUsdEstimate(value: number, currency: SupportedCurrency) {
  return currencyFormatters.get(currency)!.format(convertUsd(value, currency));
}

export function getCurrencyLabel(currency: SupportedCurrency) {
  return currencyConfig[currency].label;
}

export function getAmazonProductUrl(
  component: Pick<PcComponent, "manufacturer" | "name" | "commerce">,
  currency: SupportedCurrency,
) {
  if (currency === "USD" && component.commerce.amazonUrl) {
    return component.commerce.amazonUrl;
  }

  const query = encodeURIComponent(`${component.manufacturer} ${component.name}`);
  return `${currencyConfig[currency].amazonOrigin}/s?k=${query}`;
}
