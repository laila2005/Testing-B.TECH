const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('https://btech.com/ar', { waitUntil: 'domcontentloaded' });
  const html = await p.evaluate(() => {
    // find plus button by text content
    const plusText = Array.from(document.querySelectorAll('*')).find(el => el.textContent && el.textContent.trim() === '+' && el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE');
    
    // find buttons inside a product card
    const firstProduct = document.querySelector('[data-testid="product-card"], [class*="productCard"], [class*="product-card"]');
    const firstProductHtml = firstProduct ? firstProduct.outerHTML : 'no product card';
    
    return {
        plusText: plusText ? plusText.outerHTML : 'no plus by text',
        firstProductHtml: firstProductHtml.substring(0, 1000)
    };
  });
  console.log(JSON.stringify(html, null, 2));
  await b.close();
})();
