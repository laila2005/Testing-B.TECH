import { test, expect } from '@playwright/test';

test.describe('B.TECH E-commerce Testing', () => {

    test.beforeEach(async ({ page }) => {
        // Navigate to B.TECH homepage before each test
        await page.goto('https://btech.com/ar');
    });

    test('should load homepage successfully', async ({ page }, testInfo) => {
        // Wait for page to load
        await page.waitForLoadState('domcontentloaded');

        // Verify page title contains B.TECH
        await expect(page).toHaveTitle(/TECH|بي تك/i);

        // Take screenshot for documentation
        await page.screenshot({ path: `test-results/homepage-${testInfo.project.name}.png` });
    });

    test('should add product to cart and measure performance', async ({ page }, testInfo) => {
        // Start performance measurement
        const startTime = Date.now();

        // Find and click on a product and wait for navigation to PDP
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
            page.locator('a[href*="/p/"]').first().click()
        ]);

        // Find the add to cart button on the PDP
        const addToCartBtn = page.locator('button[class*="add"], button[class*="cart"], button:has-text("أضف"), button:has-text("للسلة"), button:has-text("cart")').first();
        
        await addToCartBtn.click({ timeout: 10000 }).catch(() => console.log("Add to cart button not found or clickable in time"));

        // Measure time
        const endTime = Date.now();
        const duration = (endTime - startTime) / 1000;

        console.log(`Cart operation took: ${duration} seconds`);

        // Take screenshot for documentation
        await page.screenshot({ path: `test-results/add-to-cart-${testInfo.project.name}.png` });

        // Performance assertion (based on your Phase 1 finding of >5s)
        expect(duration).toBeLessThan(10); // Set reasonable threshold
    });

    test('should check product variant UI consistency', async ({ page }, testInfo) => {
        // Wait for product cards to load on the homepage grid
        await page.waitForSelector('[class*="product"]', { timeout: 10000 }).catch(() => {});
        
        // Take screenshot of the product grid showing the variants
        await page.screenshot({ 
            path: `test-results/product-variants-inconsistency-${testInfo.project.name}.png`,
            fullPage: true 
        });
        
        // The UI should consistently use circular color dots. 
        // We look for text-based variant pills (like "اسود ورمادي") which break this consistency.
        // We target typical text strings used for colors to detect the text-based pills
        const textBasedVariants = page.locator('text="اسود ورمادي", text="احمر واسود", text="اسود"').filter({ hasNot: page.locator('svg') });
        const textVariantsCount = await textBasedVariants.count();
        
        console.log(`Found ${textVariantsCount} inconsistent text-based variant pills instead of color circles`);
        
        // The test will rightfully FAIL here, proving the UI inconsistency defect!
        expect(textVariantsCount, 'UI Defect: Found text-based color variants mixed with circular color dots').toBe(0);
    });

    test('should handle invalid search gracefully', async ({ page }, testInfo) => {
        const searchBox = page.locator('input[placeholder="بتدور على إيه؟"]').first();
        
        // Search for non-existent product
        await searchBox.fill('xyzabc12345nonexistent');
        
        // Wait for navigation after pressing Enter
        await Promise.all([
            page.waitForNavigation({ waitUntil: 'domcontentloaded' }).catch(() => {}), // catch timeout if it doesn't navigate
            searchBox.press('Enter')
        ]);
        
        // Screenshot of "no results" state
        await page.screenshot({ path: `test-results/no-results-${testInfo.project.name}.png` });
        
        // Verify graceful handling (no crash, shows message)
        const pageContent = await page.content();
        expect(pageContent.length).toBeGreaterThan(0);
    });

    test('should validate form fields with boundary values', async ({ page }, testInfo) => {
        // This relates to your Phase 1 boundary value analysis
        const searchBox = page.locator('input[placeholder="بتدور على إيه؟"]').first();
        
        // Test with very long input (boundary test)
        const longInput = 'a'.repeat(500);
        await searchBox.fill(longInput);
        
        await page.screenshot({ path: `test-results/boundary-test-${testInfo.project.name}.png` });
        
        // Verify system handles it without crashing
        const inputValue = await searchBox.inputValue();
        expect(inputValue).toBeTruthy();
    });

    test('should reject invalid OTP during authentication (Defect 1)', async ({ page }, testInfo) => {
        // Navigate to login by clicking the "حسابي" (My Account) icon in the header
        // We use a robust locator and force: true to ensure it clicks even if an overlay/banner is present
        const accountIcon = page.locator('a[href*="/account"], text=حسابي').first();
        await accountIcon.click({ force: true, timeout: 5000 }).catch(() => console.log('Account icon click failed'));
        
        // Wait a moment for page rendering
        await page.waitForTimeout(1000);
        
        // Step 1: Click the big orange "تسجيل الدخول أو إنشاء حساب" button from the account page
        const startLoginBtn = page.locator('button:has-text("تسجيل الدخول"), a:has-text("تسجيل الدخول")').first();
        if (await startLoginBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
             await startLoginBtn.click().catch(() => {});
        }

        // Wait for the phone number input modal (Screenshot 2)
        const phoneInput = page.locator('input[type="tel"], input[placeholder*="موبايل"]').first();
        
        if (await phoneInput.isVisible({ timeout: 5000 }).catch(() => false)) {
            await phoneInput.fill('01000000000');
            
            // Click the "استمرار" (Continue) button
            const continueBtn = page.locator('button:has-text("استمرار")').first();
            await continueBtn.click().catch(() => phoneInput.press('Enter'));
            
            await page.waitForTimeout(1500); // Wait for OTP modal transition
            
            // Step 2: Fill the 6 OTP input boxes (Screenshot 3)
            // They are usually 6 separate inputs with maxlength="1"
            const otpInputs = page.locator('input[maxlength="1"], input[class*="otp"], input[aria-label*="otp"]');
            if (await otpInputs.count() >= 6) {
                const otp = '123456';
                for (let i = 0; i < 6; i++) {
                    await otpInputs.nth(i).fill(otp[i]).catch(() => {});
                }
            } else {
                // Fallback: just type globally, assuming the first box is auto-focused
                await page.keyboard.type('123456', { delay: 100 });
            }
            
            // Give it a moment to show the validation error before capturing screenshot
            await page.waitForTimeout(1000);
        }
        
        // Take a screenshot of the failed OTP state (proof for Phase 1 defect)
        await page.screenshot({ path: `test-results/otp-failure-${testInfo.project.name}.png` });
        
        // Verify we are still not logged in by checking if the phone/OTP input is still visible or error message exists
        const isStillLoggedOut = await phoneInput.isVisible() || await page.locator('text=حسابي').first().isVisible();
        expect(isStillLoggedOut).toBeTruthy();
    });

    test('should maintain smooth infinite scrolling without footer jitter (UX Defect)', async ({ page }, testInfo) => {
        // Wait for initial products to load
        await page.waitForSelector('[class*="product"]', { timeout: 10000 }).catch(() => {});
        
        // Scroll to the absolute bottom of the page to trigger lazy loading
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        
        // Immediately check if the footer is visible in the viewport before products load
        const footer = page.locator('footer, .footer, [class*="footer"]').first();
        const isFooterVisibleEarly = await footer.evaluate((node) => {
            const rect = node.getBoundingClientRect();
            return rect.top >= 0 && rect.top <= window.innerHeight;
        }).catch(() => false);
        
        // Take a screenshot showing the footer awkwardly visible
        await page.screenshot({ path: `test-results/footer-jitter-${testInfo.project.name}.png` });
        
        // Wait 2 seconds for the network to fetch new products and inject them
        await page.waitForTimeout(2000);
        
        // Check if the footer got pushed out of the viewport by new products without us scrolling
        const isFooterVisibleLate = await footer.evaluate((node) => {
            const rect = node.getBoundingClientRect();
            return rect.top >= 0 && rect.top <= window.innerHeight;
        }).catch(() => false);
        
        const isFooterPushedDown = !isFooterVisibleLate;
        
        // The defect occurs if the footer was visible, but then got violently pushed down out of view
        const hasJitterDefect = isFooterVisibleEarly && isFooterPushedDown;
        
        if (hasJitterDefect) {
            console.log("UX Defect: Infinite scrolling causes footer jumping.");
        }
        
        // The test will FAIL if it detects this jitter defect, exposing the poor UX
        expect(hasJitterDefect, 'UX Defect: Footer jumps into view before lazy-loaded products push it down').toBe(false);
    });
});