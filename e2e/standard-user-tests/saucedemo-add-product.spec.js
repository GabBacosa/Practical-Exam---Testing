const { test, expect } = require('@playwright/test');

test('Check Sauce Demo homepage loads', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');
  const title = await page.title();
  console.log('Page title is:', title);
  expect(title).toContain('Swag Labs');
});

test('Full shopping flow', async ({ page }) => {
  await page.goto('https://www.saucedemo.com');

  // Login
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // Add products to cart
  await page.click('#add-to-cart-sauce-labs-backpack');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  await page.click('#add-to-cart-sauce-labs-bike-light');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

  // Checkout
  await page.click('.shopping_cart_link');
  await page.click('#checkout');
  await page.fill('#first-name', 'Juan');
  await page.fill('#last-name', 'Dela Cruz');
  await page.fill('#postal-code', '1000');
  await page.click('#continue');
  await page.click('#finish');

  // Verify purchase
  const confirmationText = await page.textContent('.complete-header');
  expect(confirmationText).toContain('Thank you for your order!');
});