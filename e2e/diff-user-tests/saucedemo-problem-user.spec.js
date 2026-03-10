const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Problem User', () => {

  // -------------------- problem_user --------------------
  test.describe('problem_user tests', () => {
    const username = 'problem_user';
    const password = 'secret_sauce';

    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.saucedemo.com');
      await page.fill('#user-name', username);
      await page.fill('#password', password);
      await page.click('#login-button');
    });

    test('Sorting does not work', async ({ page }) => {
      await page.selectOption('.product_sort_container', 'lohi');
      // Expect sorted order to fail
      const prices = await page.$$eval('.inventory_item_price', els => els.map(e => parseFloat(e.textContent.replace('$',''))));
      const sorted = [...prices].sort((a,b)=>a-b);
      expect(prices).not.toEqual(sorted); // negative/bug check
    });

    test('Cannot remove items from main page', async ({ page }) => {
      await page.click('#add-to-cart-sauce-labs-backpack');
      const removeButton = page.locator('#remove-sauce-labs-backpack');
      // Try clicking from product grid (main page)
      expect(await removeButton.count()).toBe(0);
    });

    test('Checkout input bug (first name overwritten)', async ({ page }) => {
      await page.click('#add-to-cart-sauce-labs-backpack');
      await page.click('.shopping_cart_link');
      await page.click('#checkout');

      await page.fill('#first-name', 'Juan');
      await page.fill('#last-name', 'Dela Cruz');

      const firstNameValue = await page.inputValue('#first-name');
      expect(firstNameValue.length).toBe(1); // Edge/bug: only 1 character remains
    });

    test('Cannot add certain products', async ({ page }) => {
      const products = [
        '#add-to-cart-sauce-labs-bolt-t-shirt',
        '#add-to-cart-sauce-labs-fleece-jacket',
        '#add-to-cart-test\\.allthethings\\(\\)-t-shirt-red'
      ];

      for (const selector of products) {
        const buttonCount = await page.locator(selector).count();
        expect(buttonCount).toBe(0); // buttons do not exist
      }
    });

    test('Product name links mismatch', async ({ page }) => {
      await page.click('.inventory_item_name'); // click first product
      const productTitle = await page.textContent('.inventory_details_name');
      expect(productTitle).not.toBe('Sauce Labs Backpack'); // bug: shows wrong page
    });

    test('Item not found for Fleece Jacket', async ({ page }) => {
      await page.click('#item_5_title_link'); // Fleece Jacket
      const notFound = await page.locator('.inventory_details_name').count();
      expect(notFound).toBe(0); // bug triggers
    });

    test('All items show same image', async ({ page }) => {
      const srcs = await page.$$eval('.inventory_item_img img', imgs => imgs.map(i => i.src));
      const uniqueImages = [...new Set(srcs)];
      expect(uniqueImages.length).toBeGreaterThan(1); // fails, all images same
    });
  });

});