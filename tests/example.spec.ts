import { test, expect } from '@playwright/test';
import { loginPage } from '../pages/login';

test.skip('has title', async ({ page }) => {
  await page.goto('https://nivian.us/autoluxe/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/web/);
});

test.skip('get started link', async ({ page }) => {
  await page.goto('https://nivian.us/autoluxe/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Sign In' }).click();

  const frame = page.frameLocator('#login-iframe');



  await page.getByRole('button', { name: 'Sign in' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Sign in to your account' })).toBeVisible();

});

test.describe('My Login Test Suite', () => {
  test('Valid Login Test', async ({ page }) => {
    const login = new loginPage(page);
    await login.navigateToLogin();
    await login.enterUsername('user1@nivian.us');
    await login.enterPassword('test1234');
    await login.submitLogin();
    
    // Add an assertion to verify successful login, e.g., check for a specific element on the dashboard
    await expect(page.getByText('Hello, Test User')).toBeVisible();
  });
});
