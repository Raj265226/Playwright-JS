import { test, expect } from '@playwright/test'

let browserName

// Runs once before all tests
test.beforeAll(async ({ browser }) => {
    browserName = browser.browserType().name()
    console.log("========== BEFORE ALL ==========")
    console.log("Browser Name :", browserName)
})

// Runs before every test
test.beforeEach(async ({ page }) => {
    console.log("========== BEFORE EACH ==========")
    await page.goto("https://demoqa.com/text-box")
    console.log("Navigated to DemoQA Text Box Page")
})

// Test Case 1
test("Verify Text Box Submission", async ({ page }) => {
    await page.getByPlaceholder("Full Name").fill("Rohit Santra")                    // getByPlaceholder
    await page.locator("#userEmail").fill("rohit@xyz.com")                           // locator - CSS getByLabel
    await page.getByRole("textbox", { name: "Current Address" }).fill("Kolkata")     // getByRole
    await page.locator("#permanentAddress").fill("West Bengal")                      // locator - CSS getByLabel
    await page.getByText("Submit").click()                                           // getByText
    await expect(page.locator("#name")).toContainText("Rohit Santra")
})

// Test Case 2
//test.only("Verify Email Field", async ({ page }) => {                               // Only Test case 2 will run
test("Verify Email Field", async ({ page }) => {
    await page.getByRole("textbox", { name: "Full Name" }).fill("Raj")               // getByRole
    await page.locator("//input[@id='userEmail']").fill("raj@xyz.com")               // locator - XPATH
    await expect(page.locator("#userEmail")).toHaveValue("raj@xyz.com")             
})

// Test Case for skip
test.skip('Test skip', async ({ page }) => {
    await page.getByPlaceholder("Full Name").fill("Skip test")
})

// Conditional Test skip check
test.skip(
    process.platform === 'linux',
    'Not supported on Linux'
)
test('Conditional Test skip check', async ({ page }) => {
    await page.getByPlaceholder("Full Name").fill("Skip test")
})

// Test suite for Skip selected Scenarios
test.describe.skip('Test suite for skip selected Scenarios', () => {
test("Verify skip test 1", async ({ page }) => {          
    await page.getByPlaceholder("Full Name").fill("Skip test")             
})
test("Verify skip test 2", async ({ page }) => {          
    await page.getByPlaceholder("Full Name").fill("Skip test")         
})
})

// Test Case for fixme
test.fixme('Test to fix later', async ({ page }) => {
    await page.getByPlaceholder("Full Name").fill("fixme test")
})

// Test suite for selected Scenarios
// test.describe.only('Test suite for selected Scenarios', () => {
// test("Verify email test 1", async ({ page }) => {          
//    await page.locator("//input[@id='userEmail']").fill("rahul@xyz.com")              
//    await expect(page.locator("#userEmail")).toHaveValue("rahul@xyz.com")             
// })
// test("Verify email test 2", async ({ page }) => {          
//    await page.locator("//input[@id='userEmail']").fill("rohan@xyz.com")              
//    await expect(page.locator("#userEmail")).toHaveValue("rohan@xyz.com")             
// })
// })

// Test for expected fail
test.fail("Known Bug Test", async ({ page }) => {
    await page.locator("//input[@id='userEmail']").fill("rr@xyz.com")              
    await expect(page.locator("#userEmail")).toHaveValue("rr")             
})

// Test for slow
test('Test slow', async ({ page }) => {
    test.slow();
    await page.locator("//input[@id='userEmail']").fill("royal@xyz.com")              
    await expect(page.locator("#userEmail")).toHaveValue("royal@xyz.com")     
})

// Runs after every test
test.afterEach(async ({ page }, testInfo) => {
    console.log("========== AFTER EACH ==========")
    console.log("Test Name :", testInfo.title)
    console.log("Status :", testInfo.status)
    await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
    })
})

// Runs once after all tests
test.afterAll(async ({browser}) => {
    console.log("========== AFTER ALL ==========")
    browser.close()
    console.log("All Test Cases Executed Successfully")
})