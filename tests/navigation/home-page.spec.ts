// spec: specs/sauce-demo-test-plan.md
// Test: Navigation and Page Load Tests > Verify home page loads successfully

import { test, expect } from '@playwright/test';

test.describe('Navigation and Page Load Tests', () => {
  test('Verify home page loads successfully', async ({ page }) => {
    // 1. Navigate to https://sauce-demo.myshopify.com/
    await page.goto('https://sauce-demo.myshopify.com/');
    
    // Expect: Page title should be 'Sauce Demo'
    await expect(page).toHaveTitle('Sauce Demo');
    
    // Expect: Home page should display banner with logo
    const logo = page.getByRole('heading', { name: 'Sauce Demo', level: 1 });
    await expect(logo).toBeVisible();
    
    // Expect: Main navigation menu should be visible
    const mainNav = page.locator('nav').first();
    await expect(mainNav).toBeVisible();
    
    // Expect: Product grid should display at least 3 products
    const products = page.locator('a').filter({ has: page.locator('img[alt]') });
    const count = await products.count();
    expect(count).toBeGreaterThanOrEqual(3);
    
    // 2. Verify all navigation links are present in the header
    // Expect: Search link should be visible
    const searchLink = page.getByRole('link', { name: 'Search' }).first();
    await expect(searchLink).toBeVisible();
    
    // Expect: About Us link should be visible
    const aboutUsLink = page.getByRole('link', { name: 'About Us' }).first();
    await expect(aboutUsLink).toBeVisible();
    
    // Expect: Log In link should be visible
    const loginLink = page.getByRole('link', { name: 'Log In' });
    await expect(loginLink).toBeVisible();
    
    // Expect: Sign up link should be visible
    const signupLink = page.getByRole('link', { name: 'Sign up' });
    await expect(signupLink).toBeVisible();
    
    // Expect: My Cart link should be visible
    const cartLink = page.getByRole('link', { name: /My Cart/ });
    await expect(cartLink).toBeVisible();
  });

  test.fixme('Navigate to each main page successfully', async ({ page }) => {
    // Catalog page (collections/all) is protected by Cloudflare WAF and returns HTTP 429
    // Cannot click 'Catalog' link - times out waiting for page to load
    await page.getByRole('link', { name: 'Catalog' }).click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Should navigate to /collections/all
    await expect(page).toHaveURL(/\/collections\/all/);
    
    // Expect: Page title should be 'Products – Sauce Demo'
    await expect(page).toHaveTitle(/Products/);
    
    // Expect: Product list should display all available products
    const products = page.locator('a').filter({ has: page.locator('img[alt]') });
    const productCount = await products.count();
    expect(productCount).toBeGreaterThan(0);
    
    // 2. Click on 'Blog' link in main navigation
    await page.getByRole('link', { name: 'Blog' }).click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Should navigate to /blogs/news
    await expect(page).toHaveURL(/\/blogs\/news/);
    
    // Expect: Page title should contain 'News'
    await expect(page).toHaveTitle(/News/);
    
    // Expect: Blog posts should be displayed
    const blogContent = page.locator('text=/First Post|This is your store/');
    await expect(blogContent).toBeVisible();
  });
});
