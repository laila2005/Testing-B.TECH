# Cover Page
**Course Name:** CET217-Software Testing and Quality Assurance 2025-2-Eng (Spring 2026)
**Project Title:** Automating B.TECH E-commerce Testing Suite
**Client Name:** B.TECH
**Group Members:** Judy Adham, Laila Mohamed (Note: Please add your 3rd member here as per the professor's exception/guidelines)
**Student IDs:** [Insert ID 1], [Insert ID 2]
**Date:** May 10, 2026

---

## 1. Introduction

B.TECH is one of Egypt's leading electronics and home appliances retailers. Their e-commerce platform handles a massive volume of traffic, especially during promotional seasons. The software problem addressed in this project involves critical functional and performance bottlenecks across high-traffic user journeys—specifically authentication, product discovery, and cart management. During our Phase 1 exploratory bug hunt, we identified severe issues including OTP rejection during login, excessive server-side latency when adding items to the cart, and UI inconsistencies in product variant displays. 

Our team's primary quality assurance objective is to perform a focused quality audit and build an automated test suite to uncover, reproduce, and document these functional, performance, and UI defects. By automating these checks, we aim to ensure a seamless acquisition and conversion flow, ultimately protecting user trust and business revenue.

## 2. Testing Methodology

Our testing methodology transitioned from **Session-Based Exploratory Testing (Phase 1)** to **Requirements-Based and Automation Testing (Phase 2)**. 

- **Testing Approach:** We utilized Exploratory Testing to organically discover critical user flow issues using heuristics and boundary value analysis. Once defects were identified (e.g., OTP failures, 5-second cart latency), we shifted to an automated regression approach to systematically reproduce these scenarios.
- **Test Case Design:** Our test cases were designed around the highest-impact bugs found in Phase 1:
  1. *Authentication Flow:* Negative testing for OTP rejection using dummy phone numbers.
  2. *Performance Benchmarking:* Asserting that the "Add to Cart" operation completes in under 10 seconds.
  3. *UI Consistency:* Validating the presence and rendering of product color swatches.
  4. *Search Robustness:* Testing boundary values (500-character inputs) and graceful error handling for invalid queries.
- **Tool Selection:** We selected **Playwright** with Node.js/TypeScript. Playwright was chosen over Selenium because of its superior speed, auto-waiting capabilities (which are essential for modern, dynamic React/Angular e-commerce sites like B.TECH), and its native ability to run cross-browser tests (Chromium, Firefox, WebKit) simultaneously. 

## 3. Implementation

The implementation of our automation scripts was conducted using Node.js and Playwright. 

**Configuration Steps:**
1. Initialized a Node.js project and installed Playwright:
   ```bash
   npm init -y
   npm install -D @playwright/test
   npx playwright install
   ```
2. Configured `playwright.config.ts` to run tests across three distinct browser engines: Chromium, Firefox, and WebKit, ensuring cross-browser compatibility.
3. Developed the test suite in `tests/btech.spec.ts`. We utilized Playwright's `Promise.all` combined with `page.waitForNavigation({ waitUntil: 'domcontentloaded' })` to handle the heavy background network requests inherent to the B.TECH production site.
4. Executed the automated suite using:
   ```bash
   npx playwright test --workers=1
   ```
   *(Note: The `--workers=1` flag was crucial to prevent triggering the client's DDoS protection).*

## 4. Testing & Results

Our Playwright automation suite successfully executed 18 parallel/sequential tests (6 core test cases across 3 browsers). 

**Results and Automation Captures:**
- **OTP Defect (Reproduced):** The script successfully navigated the authentication modal, injected a dummy phone number, and captured the failure state of the 6-digit OTP rejection. 
- **Cart Latency:** The automation measured the cart addition duration. In multiple instances, the cart operation took up to ~5.3 seconds, successfully validating our Phase 1 performance defect.
- **Search Boundaries:** The system gracefully handled extreme boundary values (500 'a' characters) without crashing, demonstrating robust frontend form validation.
- **Defect Log Status:** Screenshots of all passing and failing states were captured dynamically using `testInfo.project.name` and saved to the `/test-results/` directory as concrete evidence for developer triage.

## 5. Challenges & Solutions

**Challenge 1: Anti-Bot Protection & Rate Limiting**
Because we were executing automated scripts against a live production e-commerce platform, our parallel requests were flagged by B.TECH's security systems. This resulted in `net::ERR_INSUFFICIENT_RESOURCES` and browser context closures when running 18 tests simultaneously.
*Solution:* We adjusted our test execution strategy by throttling the Playwright workers (`--workers=1`). This sequential execution mimicked human behavior more closely and bypassed the aggressive rate limits.

**Challenge 2: Dynamic CSS Classes & Locators**
B.TECH's frontend utilizes highly dynamic, utility-based CSS classes (like Tailwind) and complex DOM structures, making standard element selection flaky.
*Solution:* We pivoted to using text-based and robust attribute selectors, such as `page.locator('text="تسجيل الدخول"')` and `input[placeholder="بتدور على إيه؟"]`, which proved highly resilient to UI framework changes.

## 6. Conclusion

In conclusion, our team successfully delivered a comprehensive quality audit and an automated regression suite tailored to B.TECH's production environment. We delivered a functional Playwright codebase capable of continuously monitoring critical user journeys (Authentication, Cart Performance, Search Integrity). 

Through this project, we learned the practical difficulties of testing production systems—specifically navigating anti-bot protections, handling asynchronous network delays, and writing resilient selectors for dynamic web applications. Future improvements would include integrating this test suite into a CI/CD pipeline (like GitHub Actions) to run nightly, and mocking the payment gateway API to safely automate the checkout flow without processing real transactions.

## References

1. Microsoft. (2026). *Playwright Documentation*. Retrieved from https://playwright.dev/
2. Kaner, C., Bach, J., & Pettichord, B. (2001). *Lessons Learned in Software Testing: A Context-Driven Approach*. Wiley.
3. B.TECH E-commerce Platform. (2026). Retrieved from https://btech.com/ar
