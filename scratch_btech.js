const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('https://btech.com/ar');
  const html = await p.evaluate(() => {
    // Find all buttons or links inside something that looks like a product card
    const btns = Array.from(document.querySelectorAll('button, a'));
    for (let b of btns) {
        if (b.closest('[class*="product"]')) {
            if (b.innerHTML.includes('svg') || b.textContent.includes('+')) {
                return b.outerHTML;
            }
        }
    }
    return 'Not found';
  });
  console.log(html);
  await b.close();
})();
