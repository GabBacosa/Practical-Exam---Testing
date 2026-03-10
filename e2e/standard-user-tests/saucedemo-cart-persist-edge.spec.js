 const { test, expect } = require('@playwright/test');
 // Cart persistence after logout/login
  test('Cart state after logout/login', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add item
    await page.click('#add-to-cart-sauce-labs-backpack');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Logout
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');

    // Login again
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Check cart count — this depends on site behavior
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).toHaveCount(0); // On SauceDemo, cart resets after logout
  });