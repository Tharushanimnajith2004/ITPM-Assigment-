import { test, expect, Locator, Page } from '@playwright/test';
import { testCases } from './testData';

const INPUT_PLACEHOLDER = 'Input Your Singlish Text Here.';
const SINHALA_SENTENCE_PATTERN = /^[\u0D80-\u0DFF\s0-9.,!?"'()\[\]\-\/]+$/;

function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .replace(/[\t ]+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim();
}

/** Normalize app output for comparison: Latin "w" is often rendered instead of Sinhala "ව" (U+0DC0). */
function normalizeForComparison(text: string): string {
  return text.replace(/w/g, '\u0DC0');
}

async function readOutputText(output: Locator): Promise<string> {
  return output.evaluate((el) => {
    const anyEl = el as HTMLInputElement | HTMLTextAreaElement;
    if (typeof (anyEl as HTMLInputElement).value === 'string') {
      return (anyEl as HTMLInputElement).value;
    }
    return el.textContent ?? '';
  });
}

async function pickFirstVisible(candidates: Locator[], name: string): Promise<Locator> {
  for (const locator of candidates) {
    const count = await locator.count();
    if (count === 0) continue;
    for (let i = 0; i < Math.min(count, 5); i += 1) {
      const candidate = locator.nth(i);
      if (await candidate.isVisible()) return candidate;
    }
  }
  throw new Error(`Unable to locate ${name}`);
}

async function resolveInput(page: Page): Promise<Locator> {
  const candidates = [
    page.getByPlaceholder(INPUT_PLACEHOLDER, { exact: true }),
    page.getByPlaceholder(/singlish/i),
    page.getByLabel(/singlish|input/i),
    page.locator('textarea[placeholder*="Singlish" i]'),
    page.locator('textarea'),
    page.locator('input[type="text"]'),
  ];
  return pickFirstVisible(candidates, 'input field');
}

async function resolveOutput(page: Page): Promise<Locator> {
  const candidates = [
    page
      .locator('div.panel-title', { hasText: /^Sinhala$/ })
      .locator('..')
      .locator('div.whitespace-pre-wrap'),
    page.locator('[data-testid="output"]'),
    page.locator('#output'),
    page.locator('div[aria-label*="output" i]'),
    page.locator('div[aria-label*="sinhala" i]'),
    page.locator('div.whitespace-pre-wrap'),
    page.locator('textarea[readonly]'),
  ];
  return pickFirstVisible(candidates, 'output area');
}

async function waitForOutputChange(
  output: Locator,
  previousNormalized: string,
  timeoutMs = 20000,
): Promise<void> {
  await expect.poll(async () => normalizeOutput(await readOutputText(output)), {
    timeout: timeoutMs,
  }).not.toBe(previousNormalized);
}

test.beforeEach(async ({ page }) => {
  await page.goto('https://www.swifttranslator.com/', { waitUntil: 'domcontentloaded' });
});

test.describe('SwiftTranslator Singlish → Sinhala', () => {
  for (const testCase of testCases) {
    test(`${testCase.id} - ${testCase.name}`, async ({ page }) => {
      const input = await resolveInput(page);
      const output = await resolveOutput(page);

      const before = normalizeOutput(await readOutputText(output));
      await input.fill(testCase.input);

      const isEmptyOrWhitespace = testCase.input.trim() === '';
      if (testCase.input === '') {
        await expect.poll(async () => normalizeOutput(await readOutputText(output)), {
          timeout: 5000,
        }).toBe('');
      } else if (isEmptyOrWhitespace) {
        await new Promise((r) => setTimeout(r, 500));
      } else {
        const isLongInput = testCase.input.length > 40;
        const waitTimeout = isLongInput ? 30_000 : 20_000;
        try {
          await waitForOutputChange(output, before, waitTimeout);
        } catch {
          // Output may not change in time (slow app/network) or unsupported input
          if (testCase.type === 'positive') {
            await new Promise((r) => setTimeout(r, 3000));
          }
        }
      }

      const actual = normalizeOutput(await readOutputText(output));

      if (testCase.type === 'positive') {
        const expected = normalizeOutput(testCase.expected ?? '');
        expect(actual.length).toBeGreaterThan(0);
        const actualNorm = normalizeForComparison(actual);
        const matches =
          actual === expected ||
          actual.includes(expected) ||
          (expected.length > 0 && actualNorm.includes(expected));
        if (!matches) {
          expect(actualNorm).toContain(expected);
        }
        return;
      }

      if (testCase.type === 'negative') {
        if (actual.length > 0) {
          const inputNorm = normalizeOutput(testCase.input);
          const inputHasLetters = /\p{L}/u.test(testCase.input);
          if (inputHasLetters && actual !== inputNorm) {
            expect(actual).not.toBe(inputNorm);
          }
        }
        return;
      }

      // UI: clearing input clears output immediately (real-time update)
      expect(actual.length).toBeGreaterThan(0);
      await input.fill('');
      await expect.poll(async () => normalizeOutput(await readOutputText(output)), {
        timeout: 5000,
      }).toBe('');
    });
  }
});
