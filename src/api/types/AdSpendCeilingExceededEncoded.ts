import * as core from '../../core';

export const adSpendCeilingExceededEncoded = core.cast.identity<AdSpendCeilingExceededEncoded>();

export interface AdSpendCeilingExceededEncoded {
  dailyBudgetCapCents: number;
  monthlySpendCeilingCents: number;
  proposedDailyBudgetCents: number;
}

export const adSpendCeilingExceededEncodedResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'dailyBudgetCapCents',
      'monthlySpendCeilingCents',
      'proposedDailyBudgetCents',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
    };
  },
  ['dailyBudgetCapCents', 'monthlySpendCeilingCents', 'proposedDailyBudgetCents'],
);

export const adSpendCeilingExceededEncodedRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      dailyBudgetCapCents: raw['dailyBudgetCapCents'],
      monthlySpendCeilingCents: raw['monthlySpendCeilingCents'],
      proposedDailyBudgetCents: raw['proposedDailyBudgetCents'],
    };
  },
  ['dailyBudgetCapCents', 'monthlySpendCeilingCents', 'proposedDailyBudgetCents'],
);
