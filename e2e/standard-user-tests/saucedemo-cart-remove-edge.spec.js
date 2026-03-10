  const { test, expect } = require('@playwright/test');
  // Removing Items from Cart
  test('Remove item from cart decreases count', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add item
    await page.click('#add-to-cart-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Remove item
    await page.click('.shopping_cart_link');
    await page.click('#remove-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
  });