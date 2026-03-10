const { test, expect } = require('@playwright/test');

test.describe('SauceDemo Performance Glitch User', () => { 
    test.describe('performance_glitch_user tests', () => {
    const username = 'performance_glitch_user';
    const password = 'secret_sauce';

    test.beforeEach(async ({ page }) => {
      await page.goto('https://www.saucedemo.com');
      await page.fill('#user-name', username);
      await page.fill('#password', password);
      await page.click('#login-button');
    });

    test('Sorting takes too long', async ({ page }) => {
      const start = Date.now();
      await page.selectOption('.product_sort_container', 'lohi');
      const end = Date.now();
      expect(end - start).toBeLessThan(3000); // edge: expects fast sorting, fails for glitch
    });

    test('Back home load delay', async ({ page }) => {
      await page.click('#react-burger-menu-btn');
      const start = Date.now();
      await page.click('#inventory_sidebar_link'); // Back Home
      const end = Date.now();
      expect(end - start).toBeLessThan(3000); // edge: slow response
    });

    test('All Items page initially unclickable', async ({ page }) => {
      await page.click('#react-burger-menu-btn');
      await page.click('#inventory_sidebar_link'); // All Items
      const clickable = await page.locator('.inventory_item_name').isEnabled();
      expect(clickable).toBe(true); // waits for UI responsiveness
    });
  });
});