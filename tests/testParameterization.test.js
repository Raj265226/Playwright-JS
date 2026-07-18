import { test, expect } from '@playwright/test'
import fs from 'fs'
import { parse } from 'csv-parse/sync'
import XLSX from 'xlsx'
// Runs before every test
test.beforeEach(async ({ page }) => {
    console.log("========== BEFORE EACH ==========")
    await page.goto("https://demoqa.com/text-box")
    await page.waitForNavigation()                             
})

// Test Case 1
test("Read JSON and Write Status", async ({ page }) => {
    const users = JSON.parse(
        fs.readFileSync("./testData/testData.json", "utf-8")
    )
    for (const user of users) {
        await page.waitForTimeout(3000)
        await page.locator("#userName").fill(user.name)
        await page.locator("#userEmail").fill(user.email)
        await page.locator("#submit").click()
        await expect(page.locator("#name")).toContainText(user.name)
        user.status = "Pass"
    }
    fs.writeFileSync(
        "./testData/testData.json",
        JSON.stringify(users, null, 4)
    )

})

// Test Case 2
test("Read CSV and Write Status", async ({ page }) => {
    // Read CSV file
    const csvFile = fs.readFileSync("./testData/testData.csv", "utf-8")
    // Convert CSV into JavaScript Objects
    const users = parse(csvFile, {
        columns: true,
        skip_empty_lines: true
    })
    // Iterate through each record
    for (const user of users) {
        await page.locator("#userName").fill(user.name)
        await page.locator("#userEmail").fill(user.email)
        await page.locator("#submit").click()
        await expect(page.locator("#name")).toContainText(user.name)
        // Update status
        user.status = "Pass"
        // Clear fields for next iteration
        await page.reload()
    }
    // Create CSV header
    let output = "name,email,status\n"
    // Convert objects back to CSV format
    users.forEach(user => {
        output += `${user.name},${user.email},${user.status}\n`
    })
    // Write updated data back into CSV
    fs.writeFileSync("./testData/testData.csv", output)
})

// Test Case 3
test.only("Read Excel and Write Status", async ({ page }) => {
    // Read Excel file
    const workbook = XLSX.readFile("./testData/testData.xlsx")
    // Get Sheet1
    const sheet = workbook.Sheets["Sheet1"]
    // Convert Sheet to JavaScript Objects
    const users = XLSX.utils.sheet_to_json(sheet)
    // Iterate through each record
    for (const user of users) {
        await page.locator("#userName").fill(user.name)
        await page.locator("#userEmail").fill(user.email)
        await page.locator("#submit").click()
        await expect(page.locator("#name")).toContainText(user.name)
        // Update status
        user.status = "Pass"
        // Prepare for next iteration
        await page.reload()
    }

//     for (let i = 2; i <= 5; i++) {              --- It can also be used
//     const userName = sheet[`A${i}`].v;
//     const email = sheet[`B${i}`].v;
//     console.log(userName);
//     console.log(email);
// }

    // Convert updated objects back to Excel Sheet
    const updatedSheet = XLSX.utils.json_to_sheet(users)
    // Replace existing Sheet1
    workbook.Sheets["Sheet1"] = updatedSheet
    // Write back to Excel file
    XLSX.writeFile(workbook, "./testData/testData.xlsx")

})

// Runs after every test
test.afterEach(async ({ page,browser }, testInfo) => {
    console.log("========== AFTER EACH ==========")
    console.log("Test Name :", testInfo.title)
    console.log("Status :", testInfo.status)
    await page.screenshot({
        path: `screenshots/${testInfo.title}.png`,
        fullPage: true
    })
    browser.close()
})
