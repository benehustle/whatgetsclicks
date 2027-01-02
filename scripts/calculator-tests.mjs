// Run from the site root with Node 24 using node --test scripts/calculator-tests.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { calculate } from '../lib/calculations.ts';

function check(slug, inputs, expected, options = {}) {
  const { error, results } = calculate(slug, inputs, options);
  assert.ok(!error, error);
  expected.forEach((want, i) => {
    const { label, value } = results[i];
    assert.ok(Number.isFinite(value), `${label} must be finite`);
    assert.ok(Math.abs(value - want) <= 1e-9 * Math.max(1, Math.abs(want)),
      `${label} got ${value}, expected ${want}`);
  });
}

function undefinedRatio(slug, inputs, index, options = {}) {
  const { error, results } = calculate(slug, inputs, options);
  if (error) return;
  assert.equal(results[index].value, null, `${slug} needs an unavailable result`);
  assert.ok(results.every(({ value }) => value === null || Number.isFinite(value)));
}

test('ROAS agrees for product costs and the equivalent gross margin', () => {
  const ads = { spend: 1000, revenue: 4000 };
  const expected = [4, 5 / 3, 1400, 25];
  const zeroSales = calculate('roas-calculator', { spend: 100, revenue: 0, cost: 0 });
  assert.equal(zeroSales.results[0].value, 0);
  assert.equal(zeroSales.results[3].value, null);
  assert.ok(calculate('roas-calculator', { spend: 0, revenue: 0, cost: 0 }).error);
  const loss = calculate('roas-calculator', { spend: 300, revenue: 150, cost: 0 });
  assert.equal(loss.results[3].value, 200);
  assert.equal(100 / loss.results[3].value, loss.results[0].value);
  check('roas-calculator', { ...ads, cost: 1600 }, expected);
  check('roas-calculator', { ...ads, margin: 60 }, expected, { marginMode: true });
  check('roas-calculator', { ...ads, cost: 3500 }, [4, 8, -500]);
  undefinedRatio('roas-calculator', { spend: 0, revenue: 4000, cost: 1600 }, 0);
  undefinedRatio('roas-calculator', { ...ads, cost: 4000 }, 1);
});

test('CPC and click projections round down to affordable whole clicks', () => {
  check('cpc-calculator', { spend: 123, clicks: 40 }, [3.075, 307.5, 3075]);
  check('cpc-calculator', { budget: 53, cpc: 2.2, target: 37 }, [24, 81.4, -28.4], { projectMode: true });
  check('cpc-calculator', { budget: 0.3, cpc: 0.1, target: 3 }, [3, 0.3, 0], { projectMode: true });
  undefinedRatio('cpc-calculator', { spend: 123, clicks: 0 }, 0);
  undefinedRatio('cpc-calculator', { budget: 53, cpc: 0, target: 37 }, 0, { projectMode: true });
});

test('Conversion targets round up and never require negative extra conversions', () => {
  check('conversion-rate-calculator', { visitors: 123, conversions: 7, target: 10 }, [700 / 123, 6, 13]);
  check('conversion-rate-calculator', { visitors: 500, conversions: 25, target: 4 }, [5, 0, 20]);
  undefinedRatio('conversion-rate-calculator', { visitors: 0, conversions: 0, target: 10 }, 0);
});

test('Google Ads budgets use a whole click count and preserve the theoretical unit cost', () => {
  check('google-ads-budget-calculator', { goal: 20, rate: 3, cpc: 2.5 }, [1667.5, 667, 250 / 3]);
  check('google-ads-budget-calculator', { goal: 15, rate: 5, cpc: 3 }, [900, 300, 60], { sales: true });
  undefinedRatio('google-ads-budget-calculator', { goal: 20, rate: 0, cpc: 2.5 }, 0);
});

test('Facebook Ads costs follow CPM, CTR and conversion rate without intermediate rounding', () => {
  const ad = { budget: 1000, cpm: 12, ctr: 2, rate: 3.5 };
  check('facebook-ads-cost-calculator', ad, [175 / 3, 250000 / 3, 5000 / 3, 120 / 7]);
  undefinedRatio('facebook-ads-cost-calculator', { ...ad, cpm: 0 }, 1);
  undefinedRatio('facebook-ads-cost-calculator', { ...ad, rate: 0 }, 3);
});

test('SEO ROI subtracts the investment and rounds up the break-even lead count', () => {
  const seo = { investment: 299, traffic: 1200, rate: 2.5, value: 40 };
  check('seo-roi-calculator', seo, [90100 / 299, 299 / 1200, 8, 30, 1200]);
  check('seo-roi-calculator', { ...seo, investment: 1500 }, [-20, 1.25, 38, 30, 1200]);
  undefinedRatio('seo-roi-calculator', { ...seo, investment: 0 }, 0);
  undefinedRatio('seo-roi-calculator', { ...seo, traffic: 0 }, 1);
});

test('Lead cost separates raw and qualified leads', () => {
  check('cost-per-lead-calculator', { spend: 735, leads: 30, qualified: 12 }, [24.5, 61.25, 40]);
  undefinedRatio('cost-per-lead-calculator', { spend: 735, leads: 30, qualified: 0 }, 1);
  undefinedRatio('cost-per-lead-calculator', { spend: 735, leads: 0, qualified: 0 }, 0);
});

test('Booked job costs apply each fee only when enabled and handle zero bookings', () => {
  const jobs = { gSpend: 3000, gLeads: 40, gJobs: 10, mSpend: 3000, mLeads: 100, mJobs: 6 };
  check('booked-job-calculator', jobs, [300, 500, 25, 6, 200]);
  const fees = { ...jobs, gFee: 299, mFee: 199 };
  check('booked-job-calculator', fees, [300, 500], { fees: false });
  check('booked-job-calculator', fees, [329.9, 3199 / 6], { fees: true });
  undefinedRatio('booked-job-calculator', { ...jobs, gJobs: 0 }, 0);
  undefinedRatio('booked-job-calculator', { ...jobs, mJobs: 0 }, 1);
});

test('Input validation rejects malformed data and inconsistent funnel counts', () => {
  const cases = [
    ['unknown-calculator', {}],
    ['roas-calculator', { spend: 500, revenue: 2000 }],
    ['roas-calculator', { spend: 500, revenue: 2000, margin: 110 }, { marginMode: true }],
    ['cpc-calculator', { spend: -1, clicks: 10 }],
    ['cpc-calculator', { spend: 100, clicks: 2.5 }],
    ['cpc-calculator', { spend: NaN, clicks: 10 }],
    ['conversion-rate-calculator', { visitors: 5, conversions: 6, target: 20 }],
    ['google-ads-budget-calculator', { goal: 3, rate: 105, cpc: 5 }],
    ['facebook-ads-cost-calculator', { budget: 500, cpm: 20, ctr: 120, rate: 5 }],
    ['seo-roi-calculator', { investment: 299, traffic: 1000, rate: 2, value: Infinity }],
    ['cost-per-lead-calculator', { spend: 100, leads: 10, qualified: 11 }],
    ['booked-job-calculator', { gSpend: 150, gLeads: 5, gJobs: 6, mSpend: 300, mLeads: 10, mJobs: 3 }],
  ];
  for (const [slug, inputs, options] of cases) {
    const result = calculate(slug, inputs, options);
    assert.ok(result.error, `${slug} should reject invalid inputs`);
    assert.deepEqual(result.results, []);
  }
});

test('CAC includes sales costs and uses gross margin for value and payback', () => {
  const slug = 'customer-acquisition-cost-calculator';
  const inputs = { spend: 1500, salesCosts: 900, customers: 20, lifetime: 360, monthly: 30 };
  check(slug, inputs, [120, 2400, 75, 3, 4]);
  check(slug, { ...inputs, spend: 0 }, [45, 900, 0, 8, 1.5]);
  for (const patch of [{ customers: 0 }, { customers: 1.2 }, { spend: NaN }, { salesCosts: -1 }, { monthly: -5 }]) {
    assert.ok(calculate(slug, { ...inputs, ...patch }).error);
  }
  for (const [patch, expected] of [
    [{ monthly: 0 }, [120, 2400, 75, 3, null]],
    [{ lifetime: 0 }, [120, 2400, 75, null, 4]],
    [{ spend: 0, salesCosts: 0 }, [0, 0, 0, null, 0]]
  ]) {
    assert.deepEqual(calculate(slug, { ...inputs, ...patch }).results.map(r => r.value), expected);
  }
});
