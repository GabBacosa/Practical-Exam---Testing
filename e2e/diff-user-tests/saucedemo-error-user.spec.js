const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Error User', () => {

   test.describe('error_user tests', () => {
    const username = 'error_user';
    const password = 'secret_sauce';

    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.saucedemo.com');
      await page.fill('#user-name', username);
      await page.fill('#password', password);
      await page.click('#login-button');
    });

    test('Cannot input last name in checkout', async ({ page }) => {
      await page.click('#add-to-cart-sauce-labs-backpack');
      await page.click('.shopping_cart_link');
      await page.click('#checkout');
      await page.fill('#first-name', 'Juan');
      await page.fill('#last-name', 'Dela Cruz');
      const lastNameValue = await page.inputValue('#last-name');
      expect(lastNameValue.length).toBe(0); // negative test
    });

    test('Checkout allowed without last name', async ({ page }) => {
      await page.click('#add-to-cart-sauce-labs-backpack');
      await page.click('.shopping_cart_link');
      await page.click('#checkout');
      await page.fill('#first-name', 'Juan');
      await page.fill('#postal-code', '1000');
      await page.click('#continue');
      const url = page.url();
      expect(url).toContain('checkout-step-two'); // bug: should not proceed
    });

    test('Finish button does not work', async ({ page }) => {
      await page.click('#add-to-cart-sauce-labs-backpack');
      await page.click('.shopping_cart_link');
      await page.click('#checkout');
      await page.fill('#first-name', 'Juan');
      await page.fill('#last-name', 'Dela Cruz');
      await page.fill('#postal-code', '1000');
      await page.click('#continue');
      await page.click('#finish');
      const confirmation = await page.locator('.complete-header').count();
      expect(confirmation).toBe(0); // negative test
    });

    test('Cannot add some products', async ({ page }) => {
      const products = [
        '#add-to-cart-sauce-labs-bolt-t-shirt',
        '#add-to-cart-sauce-labs-fleece-jacket',
        '#add-to-cart-test\\.allthethings\\(\\)-t-shirt-red'
      ];
      for (const selector of products) {
        const count = await page.locator(selector).count();
        expect(count).toBe(0);
      }
    });
  });
});