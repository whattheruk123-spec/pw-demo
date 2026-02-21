// spec: specs/sauce-demo-test-plan.md
// Test: User Account Tests

import { test, expect } from '@playwright/test';

test.describe('User Account Tests', () => {
  test.fixme('Access login page', async ({ page }) => {
    // Account pages are protected by Cloudflare WAF and return HTTP 429
    // Cannot navigate to /account/login - returns "Just a moment..." challenge page
    await page.goto('/account/login');
    
    // Expect: Login form should be visible
    const loginHeading = page.getByRole('heading', { name: 'Customer Login' });
    await expect(loginHeading).toBeVisible();
    
    // 2. Verify login form fields
    // Expect: Email Address field should be present
    const emailField = page.getByRole('textbox', { name: 'Email Address' });
    await expect(emailField).toBeVisible();
    
    // Expect: Password field should be present
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    await expect(passwordField).toBeVisible();
    
    // Expect: Sign In button should be present
    const signInBtn = page.getByRole('button', { name: 'Sign In' });
    await expect(signInBtn).toBeVisible();
    
    // Expect: 'Forgot your password?' link should be present
    const forgotLink = page.getByRole('link', { name: /Forgot your password/ });
    await expect(forgotLink).toBeVisible();
  });

  test.fixme('Access registration page', async ({ page }) => {
    // Account pages are protected by Cloudflare WAF and return HTTP 429
    // Cannot navigate to /account/register - returns "Just a moment..." challenge page
    await page.goto('/account/register');
    
    // Expect: Registration form should be visible
    const createHeading = page.getByRole('heading', { name: 'Create Account' });
    await expect(createHeading).toBeVisible();
    
    // 2. Verify registration form fields
    // Expect: First Name field should be present
    const firstNameField = page.locator('input').filter({ has: page.locator('text=/First Name/').locator('..') }).first();
    const firstNameCount = await page.locator('text=/First Name/').count();
    expect(firstNameCount).toBeGreaterThan(0);
    
    // Expect: Last Name field should be present
    const lastNameCount = await page.locator('text=/Last Name/').count();
    expect(lastNameCount).toBeGreaterThan(0);
    
    // Expect: Email Address field should be present
    const emailCount = await page.locator('text=/Email Address/').count();
    expect(emailCount).toBeGreaterThan(0);
    
    // Expect: Password field should be present
    const passwordCount = await page.locator('text=/Password/').count();
    expect(passwordCount).toBeGreaterThan(0);
    
    // Expect: Create button should be present
    const createBtn = page.getByRole('button', { name: 'Create' });
    await expect(createBtn).toBeVisible();
  });

  test.fixme('Login form validation', async ({ page }) => {
    // Account pages are protected by Cloudflare WAF and return HTTP 429
    // Cannot navigate to /account/login - returns "Just a moment..." challenge page
    await page.goto('/account/login');
    
    // Define form fields
    const emailField = page.getByRole('textbox', { name: 'Email Address' });
    const passwordField = page.getByRole('textbox', { name: 'Password' });
    const signInBtn = page.getByRole('button', { name: 'Sign In' });
    
    // 2. Enter email without password and click Sign In
    await emailField.fill('test@example.com');
    await passwordField.clear();
    await signInBtn.click();
    
    await page.waitForLoadState('networkidle');
    
    // Expect: Validation error or form still visible
    await expect(emailField).toBeVisible();
    
    // 3. Enter invalid email format
    await emailField.clear();
    await emailField.fill('invalidemail');
    await passwordField.fill('password123');
    
    // Expect: Email validation message should display or form should reject
    const emailInput = page.locator('input[type="email"]');
    const emailInputCount = await emailInput.count();
    if (emailInputCount > 0) {
      // HTML5 validation will prevent submission
      await signInBtn.click();
      await expect(page).toHaveURL(/\/account\/login/);
    }
  });

  test.fixme('Registration form validation', async ({ page }) => {
    // Account pages are protected by Cloudflare WAF and return HTTP 429
    // Cannot navigate to /account/register - returns "Just a moment..." challenge page
    await page.goto('/account/register');
    
    const inputs = page.locator('input');
    const createBtn = page.getByRole('button', { name: 'Create' });
    
    // 2. Enter only first name and click Create
    // Assume first input is First Name
    await inputs.nth(0).fill('John');
    
    // Expect: Validation error indicating missing required fields should display
    await createBtn.click();
    await page.waitForLoadState('networkidle');
    
    // Form should still be visible with unfilled required fields
    await expect(createBtn).toBeVisible();
    
    // 3. Enter invalid email format
    await inputs.nth(0).fill('John');
    await inputs.nth(1).fill('Doe');
    await inputs.nth(2).fill('invalidemail');
    
    // Expect: Email validation message should display
    const emailInputs = page.locator('input[type="email"]');
    const emailCount = await emailInputs.count();
    if (emailCount > 0) {
      await createBtn.click();
      await expect(page).toHaveURL(/\/account\/register|\/account/);
    }
  });
});
