const { chromium } = require('playwright');
const { spawn } = require('child_process');

(async () => {
  console.log('Launching browser to capture screenshots...');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 1000 } });
  
  try {
    console.log('Navigating to report...');
    await page.goto('http://127.0.0.1:9323', { waitUntil: 'networkidle' });
    
    // 1. Screenshot 1: Dashboard Header
    console.log('Capturing Screenshot 1 (Dashboard Header)...');
    await page.screenshot({ path: 'Screenshot_1_Dashboard_Header.png', clip: { x: 0, y: 0, width: 1280, height: 400 } });
    
    // 2. Screenshot 2: WebKit Error Trace
    console.log('Capturing Screenshot 2 (WebKit Error Trace)...');
    
    // Playwright's HTML report has a summary, we can try to click "Failed"
    try {
      await page.click('text=Failed');
      // Wait for rows to update
      await new Promise(r => setTimeout(r, 1000));
      
      // Try to find a webkit failed test
      const webkitLocator = page.locator('text=webkit').first();
      if (await webkitLocator.isVisible()) {
          await webkitLocator.click();
          await new Promise(r => setTimeout(r, 2000)); // wait for details to open
          
          await page.screenshot({ path: 'Screenshot_2_WebKit_Error.png' });
          console.log('Screenshot 2 captured successfully!');
      } else {
          console.log('Could not find a webkit row to click. Capturing full page instead.');
          await page.screenshot({ path: 'Screenshot_2_WebKit_Error_Fallback.png' });
      }
    } catch (e) {
      console.log('Error navigating to webkit failure, capturing fallback screenshot.', e.message);
      await page.screenshot({ path: 'Screenshot_2_WebKit_Error_Fallback.png' });
    }
    
    console.log('\n✅ Screenshots captured! Check your project folder for the .png files.');
  } catch (err) {
    console.error('Error taking screenshots:', err);
  } finally {
    await browser.close();
    process.exit(0);
  }
})();
