// spec: specs/sauce-demo-test-plan.md
// Test: Product Catalog and Browsing Tests

import { test, expect } from '@playwright/test';

test.describe('Product Catalog and Browsing Tests', () => {
  test('View all products in catalog', async ({ page }) => {
    // 1. Navigate to Catalog page (/collections/all)
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    
    // Expect: All available products should be displayed
    const productLinks = page.locator('a').filter({ has: page.locator('img[alt]') });
    const productCount = await productLinks.count();
    expect(productCount).toBeGreaterThan(0);
    
    // Expect: Each product should show name, price, and image
    for (let i = 0; i < Math.min(3, productCount); i++) {
      const productLink = productLinks.nth(i);
      const img = productLink.locator('img');
      await expect(img).toBeVisible();
    }
    
    // Expect: Products should be clickable
    const firstProduct = productLinks.first();
    await expect(firstProduct).toBeEnabled();
    
    // 2. Verify product count and pricing accuracy
    // Expect: All 7 products should be visible
    expect(productCount).toBeGreaterThanOrEqual(7);
    
    // Expect: Prices should display in GBP (£)
    const priceElements = page.locator('text=/£\\d+\\.\\d+/');
    const priceCount = await priceElements.count();
    expect(priceCount).toBeGreaterThan(0);
    
    // Expect: Sold out items should have 'Sold Out' label
    const soldOutLabels = page.locator('text=Sold Out');
    const soldOutCount = await soldOutLabels.count();
    expect(soldOutCount).toBeGreaterThanOrEqual(2);
    
    // 3. Verify sold out products display correctly
    // Expect: Brown Shades should show 'Sold Out' status
    const brownShades = page.getByRole('link', { name: /Brown Shades/ });
    const brownShadesParent = brownShades.locator('..').first();
    const brownSoldOut = brownShadesParent.locator('text=Sold Out');
    await expect(brownSoldOut).toBeVisible();
    
    // Expect: White sandals should show 'Sold Out' status
    const whiteSandals = page.getByRole('link', { name: /White sandals/ });
    const whiteSandalsParent = whiteSandals.locator('..').first();
    const whiteSoldOut = whiteSandalsParent.locator('text=Sold Out');
    await expect(whiteSoldOut).toBeVisible();
    
    // Expect: Sold out products should still be viewable
    await expect(brownShades).toBeVisible();
    await expect(whiteSandals).toBeVisible();
  });

  test.fixme('View product details', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    
    /*
    // 1. Navigate to Catalog and click on 'Black heels' product
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Should navigate to product detail page
    await expect(page).toHaveURL(/\/products\//);
    
    // Expect: Product name 'Black heels' should be displayed
    const productName = page.getByRole('heading', { name: 'Black heels', level: 1 });
    await expect(productName).toBeVisible();
    
    // Expect: Product price '£45.00' should be shown
    const price = page.getByRole('heading', { name: '£45.00' });
    await expect(price).toBeVisible();
    
    // Expect: Product image should be visible
    const productImg = page.locator('img[alt="Product Image"]');
    await expect(productImg).toBeVisible();
    
    // 2. Verify product options are available
    // Expect: Size dropdown should be present with options (S, M, L)
    const sizeSelect = page.locator('select').first();
    await expect(sizeSelect).toBeVisible();
    
    // Get the select element and verify options
    const sizeOptions = await sizeSelect.locator('option').allTextContents();
    expect(sizeOptions).toContain('S');
    expect(sizeOptions).toContain('M');
    expect(sizeOptions).toContain('L');
    
    // Expect: Color dropdown should be present
    const colorSelect = page.locator('select').nth(1);
    await expect(colorSelect).toBeVisible();
    
    // Expect: Default selections should be shown (S and Red)
    await expect(sizeSelect).toHaveValue('S');
    await expect(colorSelect).toHaveValue('Red');
    
    // 3. Verify product description is displayed
    // Expect: Product description area should contain text
    const description = page.locator('text=/This area is populated by the product description/');
    await expect(description).toBeVisible();
    
    // Expect: Links within description should be clickable
    const descLink = page.locator('a', { has: page.locator('text=/9 ways to write compelling/') });
    const linkCount = await page.locator('text=/ways to write compelling/').count();
    expect(linkCount).toBeGreaterThan(0);
    */
  });
});
