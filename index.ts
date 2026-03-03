import { chromium } from "playwright";

const test = {
    google_meet_url: "https://meet.google.com/rdm-uxmv-fod",
    name: "Manav-noteTakingBOT",
    duration: 10
};

async function main() {
    console.log("Started");

    const browser = await chromium.launch({
        headless: false, // 👈 turn off for now
        args: [
            '--use-fake-ui-for-media-stream',
            '--disable-blink-features=AutomationControlled',
        ],
    });

    console.log("Browser launched");

    const context = await browser.newContext({
        permissions: ['microphone', 'camera'],
        viewport: { width: 1280, height: 720 },
    });

    await context.grantPermissions(['camera', 'microphone'], {
        origin: 'https://meet.google.com'
    });

    const page = await context.newPage();

    await page.goto(test.google_meet_url);

    console.log("Navigated to Meet");

    await page.waitForTimeout(10000); // stay open 10 sec

    await browser.close();
}

main();