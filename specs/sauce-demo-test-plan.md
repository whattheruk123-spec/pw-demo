# Sauce Demo E-Commerce Test Plan

## Application Overview

Sauce Demo is a Shopify-based e-commerce demonstration site that showcases a complete online store experience. The application includes product catalog browsing, product search, shopping cart management, user account registration/login, and blog/informational content. The site supports customer interactions including product selection with options (size, color), cart operations, and checkout flow. Key areas for automation testing include navigation, product catalog, search functionality, account management, cart operations, and page responsiveness.

## Test Scenarios

### 1. Navigation and Page Load Tests

**Seed:** `tests/seed.spec.ts`

#### 1.1. Verify home page loads successfully

**File:** `tests/navigation/home-page.spec.ts`

**Steps:**
  1. Navigate to https://sauce-demo.myshopify.com/
    - expect: Page title should be 'Sauce Demo'
    - expect: Home page should display banner with logo
    - expect: Main navigation menu should be visible
    - expect: Product grid should display at least 3 products
  2. Verify all navigation links are present in the header
    - expect: Search link should be visible
    - expect: About Us link should be visible
    - expect: Log In link should be visible
    - expect: Sign up link should be visible
    - expect: My Cart link should be visible

#### 1.2. Navigate to each main page successfully

**File:** `tests/navigation/main-pages.spec.ts`

**Steps:**
  1. Click on 'Catalog' link in main navigation
    - expect: Should navigate to /collections/all
    - expect: Page title should be 'Products – Sauce Demo'
    - expect: Product list should display all available products
  2. Click on 'Blog' link in main navigation
    - expect: Should navigate to /blogs/news
    - expect: Page title should contain 'News'
    - expect: Blog posts should be displayed
  3. Click on 'About Us' link in main navigation
    - expect: Should navigate to /pages/about-us
    - expect: Page should display about content
    - expect: Links to Sauce website should be present

### 2. Product Catalog and Browsing Tests

**Seed:** `tests/seed.spec.ts`

#### 2.1. View all products in catalog

**File:** `tests/products/catalog-browsing.spec.ts`

**Steps:**
  1. Navigate to Catalog page (/collections/all)
    - expect: All available products should be displayed
    - expect: Each product should show name, price, and image
    - expect: Products should be clickable
  2. Verify product count and pricing accuracy
    - expect: All 7 products should be visible (Black heels, Bronze sandals, Brown Shades, Grey jacket, Noir jacket, Striped top, White sandals)
    - expect: Prices should display in GBP (£)
    - expect: Sold out items should have 'Sold Out' label
  3. Verify sold out products display correctly
    - expect: Brown Shades should show 'Sold Out' status
    - expect: White sandals should show 'Sold Out' status
    - expect: Sold out products should still be viewable but not purchasable

#### 2.2. View product details

**File:** `tests/products/product-details.spec.ts`

**Steps:**
  1. Click on 'Black heels' product from catalog
    - expect: Should navigate to product detail page
    - expect: Product name 'Black heels' should be displayed
    - expect: Product price '£45.00' should be shown
    - expect: Product image should be visible
  2. Verify product options are available
    - expect: Size dropdown should be present with options (S, M, L)
    - expect: Color dropdown should be present
    - expect: Default selections should be shown (S and Red)
  3. Verify product description is displayed
    - expect: Product description area should contain text
    - expect: Links within description should be clickable

### 3. Shopping Cart Tests

**Seed:** `tests/seed.spec.ts`

#### 3.1. Add product to cart

**File:** `tests/cart/add-to-cart.spec.ts`

**Steps:**
  1. Navigate to a product detail page (e.g., Black heels)
    - expect: Product detail page should load successfully
  2. Select product options (Size: S, Color: Red are defaults)
    - expect: Options should be selectable
  3. Click 'Add to Cart' button
    - expect: Product should be added to cart
    - expect: Cart counter should update from 0 to 1
    - expect: Add to Cart button should become disabled after adding

#### 3.2. View shopping cart

**File:** `tests/cart/view-cart.spec.ts`

**Steps:**
  1. Add a product to cart (Black heels - £45.00)
    - expect: Product should be in cart
  2. Click 'Check Out' or navigate to /cart
    - expect: Cart page should load successfully
    - expect: Product should be listed with correct name and price
    - expect: Cart total should show £45.00
  3. Verify cart contents display
    - expect: Product image should be visible
    - expect: Product details (size and color) should be shown
    - expect: Quantity field should show 1
    - expect: Price per item and total should be displayed

#### 3.3. Modify cart quantity

**File:** `tests/cart/modify-quantity.spec.ts`

**Steps:**
  1. Navigate to shopping cart with 1 item
    - expect: Cart should display the item with quantity 1
  2. Change quantity value in the text field to 2
    - expect: Quantity field should update to 2
  3. Click 'Update' button
    - expect: Quantity should be updated to 2
    - expect: Cart total should update to £90.00

#### 3.4. Remove item from cart

**File:** `tests/cart/remove-item.spec.ts`

**Steps:**
  1. Navigate to shopping cart with items
    - expect: Cart should display items
  2. Click 'x' remove button next to a product
    - expect: Item should be removed from cart
    - expect: Cart should become empty or show remaining items
    - expect: Cart counter should update

#### 3.5. Add order notes to cart

**File:** `tests/cart/order-notes.spec.ts`

**Steps:**
  1. Navigate to shopping cart with items
    - expect: Order notes text field should be visible
  2. Enter text in 'Add a note to your order...' field
    - expect: Text should be entered in the field
  3. Click 'Update' button
    - expect: Notes should be saved

#### 3.6. Empty cart scenarios

**File:** `tests/cart/empty-cart.spec.ts`

**Steps:**
  1. Navigate to cart with zero items
    - expect: Cart should show appropriate empty state message
    - expect: Continue Shopping button should be available
  2. Click 'Continue Shopping' button
    - expect: Should navigate back to product catalog (/collections/all)

### 4. Search Functionality Tests

**Seed:** `tests/seed.spec.ts`

#### 4.1. Access search page

**File:** `tests/search/search-page.spec.ts`

**Steps:**
  1. Click on 'Search' link in the top navigation
    - expect: Should navigate to /search
    - expect: Page title should contain 'Search'
    - expect: Search input field should be visible

#### 4.2. Search for products

**File:** `tests/search/search-products.spec.ts`

**Steps:**
  1. Navigate to search page and enter 'jacket' in search field
    - expect: Search should be performed
    - expect: Results should display products matching 'jacket'
  2. Search for 'heels'
    - expect: Results should show products with heels in the name

#### 4.3. Handle empty search

**File:** `tests/search/empty-search.spec.ts`

**Steps:**
  1. Navigate to search page without performing search
    - expect: Message stating 'No search performed' should display
    - expect: Suggestion to try homepage should be shown

#### 4.4. Search with no results

**File:** `tests/search/no-results.spec.ts`

**Steps:**
  1. Search for non-existent product (e.g., 'xyz123')
    - expect: No results message should display
    - expect: User should be directed back to homepage

### 5. User Account Tests

**Seed:** `tests/seed.spec.ts`

#### 5.1. Access login page

**File:** `tests/account/login-page.spec.ts`

**Steps:**
  1. Click on 'Log In' link in header navigation
    - expect: Should navigate to /account/login
    - expect: Page title should be 'Account – Sauce Demo'
    - expect: Login form should be visible
  2. Verify login form fields
    - expect: Email Address field should be present
    - expect: Password field should be present
    - expect: Sign In button should be present
    - expect: 'Forgot your password?' link should be present

#### 5.2. Access registration page

**File:** `tests/account/registration-page.spec.ts`

**Steps:**
  1. Click on 'Sign up' link in header navigation
    - expect: Should navigate to /account/register
    - expect: Page title should contain 'Create Account'
    - expect: Registration form should be visible
  2. Verify registration form fields
    - expect: First Name field should be present
    - expect: Last Name field should be present
    - expect: Email Address field should be present
    - expect: Password field should be present
    - expect: Create button should be present

#### 5.3. Login form validation

**File:** `tests/account/login-validation.spec.ts`

**Steps:**
  1. Navigate to login page
    - expect: Login form should be displayed
  2. Click Sign In button with empty fields
    - expect: Validation error should be shown or request should be rejected
  3. Enter email without password and click Sign In
    - expect: Validation error should be shown
  4. Enter invalid email format and click Sign In
    - expect: Email validation message should display

#### 5.4. Registration form validation

**File:** `tests/account/registration-validation.spec.ts`

**Steps:**
  1. Navigate to registration page
    - expect: Registration form should be displayed
  2. Click Create button with empty fields
    - expect: Validation error should be shown
  3. Enter only first name and click Create
    - expect: Validation error indicating missing required fields should display
  4. Enter invalid email format
    - expect: Email validation message should display

### 6. Navigation Consistency Tests

**Seed:** `tests/seed.spec.ts`

#### 6.1. Verify footer links are consistent

**File:** `tests/navigation/footer-links.spec.ts`

**Steps:**
  1. Scroll to footer on home page
    - expect: Footer section should be visible
    - expect: Search link should be present
    - expect: About Us link should be present
    - expect: Social media links should be visible (Facebook, Twitter, Instagram, Pinterest)
  2. Click footer Search link
    - expect: Should navigate to /search
  3. Click footer About Us link
    - expect: Should navigate to /pages/about-us

#### 6.2. Verify payment method icons

**File:** `tests/navigation/payment-icons.spec.ts`

**Steps:**
  1. Scroll to footer to view payment icons
    - expect: Amex icon should be visible
    - expect: Visa icon should be visible
    - expect: Mastercard icon should be visible

#### 6.3. Logo links to home page

**File:** `tests/navigation/logo.spec.ts`

**Steps:**
  1. Navigate to any page (e.g., /collections/all)
    - expect: Sauce Demo logo should be visible in header
  2. Click on logo
    - expect: Should navigate to home page (/)
    - expect: Home page content should load

### 7. Product Options Variability Tests

**Seed:** `tests/seed.spec.ts`

#### 7.1. Select different product size options

**File:** `tests/products/size-options.spec.ts`

**Steps:**
  1. Navigate to product detail page (Black heels)
    - expect: Size dropdown should show options: S, M, L
  2. Select size 'M'
    - expect: Size dropdown should display 'M' as selected
  3. Select size 'L'
    - expect: Size dropdown should display 'L' as selected

#### 7.2. Select different product color options

**File:** `tests/products/color-options.spec.ts`

**Steps:**
  1. Navigate to product detail page (Black heels)
    - expect: Color dropdown should be available
  2. Click on Color dropdown
    - expect: Color options should be displayed (at least Red)

#### 7.3. Add products with different options to cart

**File:** `tests/cart/product-options-in-cart.spec.ts`

**Steps:**
  1. Navigate to product page and select Size: M, Color: Red
    - expect: Options should be selected
  2. Click Add to Cart
    - expect: Product with selected options should be added to cart
    - expect: Cart should update
  3. View cart and verify product shows correct options
    - expect: Cart should display 'Black heels - M / Red'

### 8. UI Elements and Interaction Tests

**Seed:** `tests/seed.spec.ts`

#### 8.1. Verify button states (enabled/disabled)

**File:** `tests/ui/button-states.spec.ts`

**Steps:**
  1. Navigate to product page
    - expect: Add to Cart button should be enabled
  2. Click Add to Cart button
    - expect: Add to Cart button should become disabled after clicking

#### 8.2. Verify cart counter updates

**File:** `tests/ui/cart-counter.spec.ts`

**Steps:**
  1. Navigate to home page
    - expect: Cart counter should show 0
  2. Add a product to cart
    - expect: Cart counter should update to 1
  3. Add another product to cart
    - expect: Cart counter should update to 2

#### 8.3. Verify product image clickability

**File:** `tests/ui/product-image-link.spec.ts`

**Steps:**
  1. Navigate to product listing page
    - expect: Product images should be visible
  2. Click on a product image
    - expect: Should navigate to product detail page

### 9. Content and Information Tests

**Seed:** `tests/seed.spec.ts`

#### 9.1. Verify blog content displays

**File:** `tests/content/blog-display.spec.ts`

**Steps:**
  1. Navigate to Blog page (/blogs/news)
    - expect: Blog post titled 'First Post' should be visible
    - expect: Post date (12 Mar) should be displayed
    - expect: Author information should be shown
  2. Verify blog post content
    - expect: Blog post text should be visible
    - expect: Links in the post should be clickable

#### 9.2. Verify About Us page content

**File:** `tests/content/about-us-page.spec.ts`

**Steps:**
  1. Navigate to About Us page
    - expect: Page title should be 'About Us'
    - expect: About Us content should be displayed with Sauce Demo description
  2. Click on Sauce link in About Us section
    - expect: Should navigate to sauceapp.io (external link)

### 10. Cross-Navigation and Page Relationships Tests

**Seed:** `tests/seed.spec.ts`

#### 10.1. Navigate from product detail back to catalog

**File:** `tests/navigation/product-to-catalog.spec.ts`

**Steps:**
  1. Navigate to product detail page
    - expect: Product detail page should load
  2. Click on breadcrumb 'Products' link or back button
    - expect: Should navigate back to catalog page

#### 10.2. Maintain cart data across navigation

**File:** `tests/navigation/cart-persistence.spec.ts`

**Steps:**
  1. Add item to cart
    - expect: Item should be in cart
    - expect: Cart counter should update
  2. Navigate to different pages (catalog, about, blog)
    - expect: Cart counter should still show item count
    - expect: Cart data should persist
  3. Navigate back to cart
    - expect: Added items should still be present in cart
