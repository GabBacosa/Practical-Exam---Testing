  const { test, expect } = require('@playwright/test');
const { test, expect } = require('@playwright/test');

// Checkout Form Validation
test('Checkout form requires all fields', async ({ page }) => {
    await page.goto('https://www.saucedemo.com');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Add an item
    await page.click('#add-to-cart-sauce-labs-backpack');

    // Checkout without filling form
    await page.click('.shopping_cart_link');
    await page.click('#checkout');
    await page.click('#continue');

    const error = page.locator('[data-test="error"]');
    await expect(error).toHaveText(/first name is required/i);

    await page.fill('#first-name', 'Juan');
    await page.click('#continue');

    await expect(error).toHaveText(/last name is required/i);

    await page.fill('#last-name', 'Dela Cruz');
    await page.click('#continue');

    await expect(error).toHaveText(/postal code is required/i);
  });