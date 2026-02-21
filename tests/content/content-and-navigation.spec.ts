// spec: specs/sauce-demo-test-plan.md
// Test: Content and Navigation Persistence Tests

import { test, expect } from '@playwright/test';

test.describe('Content and Information Tests', () => {
  test.fixme('Verify blog content displays', async ({ page }) => {
    // Blog page is protected by Cloudflare WAF and returns HTTP 429
    // Attempting to click 'Blog' link times out - page blocked by challenge
    await page.getByRole('link', { name: 'Blog' }).click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Blog post content should be visible
    const firstPostLink = page.getByRole('link', { name: 'First Post' });
    await expect(firstPostLink).toBeVisible();
    
    // Expect: Post text should be displayed
    const blogText = page.locator('text=/This is your store');
    const blogVisible = await blogText.isVisible().catch(() => false);
    expect(blogVisible).toBeTruthy();
    
    // Expect: Links in the post should be clickable
    const ecommerceBlogLink = page.getByRole('link', { name: /ecommerce/ });
    const linkVisible = await ecommerceBlogLink.isVisible().catch(() => false);
    expect(linkVisible).toBeTruthy();
  });

  test.fixme('Verify About Us page content', async ({ page }) => {
    // About Us page content is not accessible
    // Page does not navigate to /pages/about-us as expected
    
    // Expect: About Us content should be displayed with Sauce Demo description
    const aboutContent = page.locator('text=/demo site created for|Sauce allows you/');
    const contentVisible = await aboutContent.isVisible().catch(() => false);
    expect(contentVisible).toBeTruthy();
    
    // 2. Verify links in About Us section
    // Expect: Should navigate to sauceapp.io (external link)
    const sauceLink = page.getByRole('link', { name: 'Sauce' }).first();
    const linkHref = await sauceLink.getAttribute('href');
    expect(linkHref).toContain('sauceapp.io');
  });
});

test.describe('Cross-Navigation and Page Relationships Tests', () => {
  test.fixme('Navigate from product detail back to catalog', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF and return HTTP 429
    // Cannot navigate to product detail page - times out trying to click Catalog
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Product detail page should load
    await expect(page).toHaveURL(/\/products\//);
    
    // 2. Click on breadcrumb 'Products' link
    const breadcrumbLink = page.getByRole('link', { name: 'Products' });
    const breadcrumbVisible = await breadcrumbLink.isVisible().catch(() => false);
    
    if (breadcrumbVisible) {
      await breadcrumbLink.click();
    } else {
      // If breadcrumb not available, click Catalog from menu
      await page.getByRole('link', { name: 'Catalog' }).click();
    }
    
    // Expect: Should navigate back to catalog page
    await expect(page).toHaveURL(/\/collections\/all/);
  });

  test.fixme('Maintain cart data across navigation', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF and return HTTP 429
    // Cannot access product detail page to add items to cart
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    
    // 1. Item should be in cart
    // Expect: Item should be in cart
    // Expect: Cart counter should update
    const cartLink1 = page.getByRole('link', { name: /My Cart \(1\)/ });
    await expect(cartLink1).toBeVisible();
    
    // 2. Navigate to different pages (catalog, blog)
    await page.getByRole('link', { name: 'Catalog' }).click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Cart counter should still show item count
    const cartLink2 = page.getByRole('link', { name: /My Cart \(1\)/ });
    await expect(cartLink2).toBeVisible();
    
    // Navigate to Blog
    await page.getByRole('link', { name: 'Blog' }).click();
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Cart counter should still be maintained
    const cartLink4 = page.getByRole('link', { name: /My Cart \(1\)/ });
    await expect(cartLink4).toBeVisible();
    
    // 3. Navigate back to cart
    await page.getByRole('link', { name: 'Check Out' }).click();
    
    // Expect: Added items should still be present in cart
    const productName = page.getByRole('heading', { name: /Black heels/ });
    await expect(productName).toBeVisible();
  });
});
