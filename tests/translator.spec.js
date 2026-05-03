import { test, expect } from '@playwright/test';
import { negativeCases } from '../testdata.js';

test.describe('Negative Transliteration Tests', () => {
	for (const data of negativeCases) {
		test(data.id, async ({ page }) => {
			// Open website
			await page.goto('https://www.pixelssuite.com/chat-translator');

			// Locate input & output
			const inputBox = page.locator('textarea').first();
			const outputBox = page.locator('textarea').nth(1);

			// Type Singlish
			await inputBox.fill(data.input);

			// Wait for translation
			await page.waitForTimeout(2000);

			// Get output
			const actual = await outputBox.inputValue();

			// NEGATIVE test → should be incorrect
			expect(actual).not.toBe(data.expected);
		});
	}
});
