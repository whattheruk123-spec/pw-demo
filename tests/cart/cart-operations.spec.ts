// spec: specs/sauce-demo-test-plan.md
// Test: Shopping Cart Tests

import { test, expect } from '@playwright/test';

test.describe('Shopping Cart Tests', () => {
  test.fixme('Add product to cart', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    // The site returns HTTP 429 (Too Many Requests) and "Just a moment..." challenge page
    // Tests cannot proceed until Cloudflare blocking is resolved
    // 1. Navigate to product detail page (Black heels)
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    
    // Expect: Product detail page should load successfully
    await expect(page).toHaveURL(/\/products\//);  
    await page.waitForLoadState('domcontentloaded');
    
    // 2. Select product options (Size: S, Color: Red are defaults)
    const sizeSelect = page.locator('select').first();
    const colorSelect = page.locator('select').nth(1);
    
    // Expect: Options should be selectable
    await expect(sizeSelect).toBeVisible();
    await expect(colorSelect).toBeVisible();
    
    // Options are already selected by default (S and Red)
    
    // 3. Click 'Add to Cart' button
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeEnabled();
    await addBtn.click();
    
    // Expect: Product should be added to cart
    // Expect: Cart counter should update from 0 to 1
    const cartAfter = page.getByRole('link', { name: /My Cart \(1\)/ });
    await expect(cartAfter).toBeVisible();
  });

  test.fixme('View shopping cart', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    // The site returns HTTP 429 (Too Many Requests) and "Just a moment..." challenge page
    // Tests cannot proceed until Cloudflare blocking is resolved
    // 1. Add a product to cart (Black heels - £45.00)
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    
    // Expect: Product should be in cart - verified by cart counter update
    await expect(page.getByRole('link', { name: /My Cart \(1\)/ })).toBeVisible();
    
    // 2. Click 'Check Out' or navigate to /cart
    await page.getByRole('link', { name: 'Check Out' }).click();
    
    // Expect: Cart page should load successfully
    await expect(page).toHaveURL(/\/cart/);
    
    // Expect: Product should be listed with correct name and price
    const productName = page.getByRole('heading', { name: /Black heels/ });
    await expect(productName).toBeVisible();
    
    const price = page.locator('text=£45.00');
    const priceCount = await price.count();
    expect(priceCount).toBeGreaterThan(0);
    
    // Expect: Cart total should show £45.00
    const cartTotal = page.getByRole('heading', { name: 'Total £45.00' });
    await expect(cartTotal).toBeVisible();
    
    // 3. Verify cart contents display
    // Expect: Product image should be visible
    const productImg = page.locator('img').filter({ has: page.locator('[alt*="Black heels"]') });
    const imgCount = await page.locator('img[alt*="Black heels"]').count();
    expect(imgCount).toBeGreaterThan(0);
    
    // Expect: Product details (size and color) should be shown
    const productDetails = page.locator('text=/Black heels.*S.*Red/');
    const detailCount = await productDetails.count();
    expect(detailCount).toBeGreaterThan(0);
    
    // Expect: Quantity field should show 1
    const qtyField = page.locator('input[type="text"]').first();
    await expect(qtyField).toHaveValue('1');
    
    // Expect: Price per item and total should be displayed
    const priceElements = page.locator('text=/£45.00/');
    const priceElementCount = await priceElements.count();
    expect(priceElementCount).toBeGreaterThanOrEqual(2);
  });

  test.fixme('Modify cart quantity', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    // The site returns HTTP 429 (Too Many Requests) and "Just a moment..." challenge page
    // Tests cannot proceed until Cloudflare blocking is resolved
    // Setup: Add product and navigate to cart
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    await page.getByRole('link', { name: 'Check Out' }).click();
    
    // 1. Navigate to shopping cart with 1 item
    // Expect: Cart should display the item with quantity 1
    const qtyField = page.locator('input[type="text"]').first();
    await expect(qtyField).toHaveValue('1');
    
    // 2. Change quantity value in the text field to 2
    await qtyField.clear();
    await qtyField.fill('2');
    
    // Expect: Quantity field should update to 2
    await expect(qtyField).toHaveValue('2');
    
    // 3. Click 'Update' button
    const updateBtn = page.getByRole('button', { name: 'Update' });
    await updateBtn.click();
    
    // Expect: Quantity should be updated to 2
    await expect(qtyField).toHaveValue('2');
    
    // Expect: Cart total should update to £90.00
    const cartTotal = page.getByRole('heading', { name: 'Total £90.00' });
    await expect(cartTotal).toBeVisible();
  });

  test.fixme('Remove item from cart', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    // The site returns HTTP 429 (Too Many Requests) and "Just a moment..." challenge page
    // Tests cannot proceed until Cloudflare blocking is resolved
    // Setup: Add product and navigate to cart
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    await page.getByRole('link', { name: 'Check Out' }).click();
    
    // 1. Navigate to shopping cart with items
    // Expect: Cart should display items
    const productName = page.getByRole('heading', { name: /Black heels/ });
    await expect(productName).toBeVisible();
    
    // 2. Click 'x' remove button next to a product
    const removeLink = page.getByRole('link', { name: 'x' });
    await removeLink.click();
    
    // Expect: Item should be removed from cart
    await page.waitForLoadState('domcontentloaded');
    
    // Expect: Cart should become empty or show remaining items
    const emptyMessage = page.locator('text=/No search performed|empty|Continue Shopping/');
    const continueBtn = page.getByRole('link', { name: /Continue Shopping/ });
    const isEmpty = await continueBtn.isVisible();
    expect(isEmpty).toBeTruthy();
    
    // Expect: Cart counter should update
    const cartLink = page.getByRole('link', { name: /My Cart \(0\)/ });
    await expect(cartLink).toBeVisible();
  });

  test.fixme('Add order notes to cart', async ({ page }) => {
    // Product detail pages are blocked by Cloudflare WAF protection
    // The site returns HTTP 429 (Too Many Requests) and "Just a moment..." challenge page
    // Tests cannot proceed until Cloudflare blocking is resolved
    // Product detail pages are blocked by Cloudflare WAF protection
    // Setup: Add product and navigate to cart
    await page.goto('https://sauce-demo.myshopify.com/collections/all');
    await page.getByRole('link', { name: /Black heels/ }).first().click();
    await page.waitForLoadState('domcontentloaded');
    const addBtn = page.getByRole('button', { name: 'Add to Cart' });
    await expect(addBtn).toBeVisible();
    await addBtn.click();
    await page.getByRole('link', { name: 'Check Out' }).click();
    
    // 1. Order notes text field should be visible
    const notesField = page.getByPlaceholder('Add a note to your order...');
    await expect(notesField).toBeVisible();
    
    // 2. Enter text in the field
    const noteText = 'Please deliver on Tuesday';
    await notesField.fill(noteText);
    
    // Expect: Text should be entered in the field
    await expect(notesField).toHaveValue(noteText);
    
    // 3. Click 'Update' button
    const updateBtn = page.getByRole('button', { name: 'Update' });
    await updateBtn.click();
    
    // Expect: Notes should be saved
    await expect(notesField).toHaveValue(noteText);
  });
});
