import { test, expect } from '@playwright/test'

// Runs before every test
test.beforeEach(async ({ page }) => {
    console.log("========== BEFORE EACH ==========")
    await page.goto("https://demoqa.com/")
    await page.waitForNavigation()                                  // wait for navigation to complete
})

// Test Case 1
test("Test dropdowns and waits", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Widgets").click()
    await page.getByText("Select Menu").click()
    // Select Value
    await page.locator("#withOptGroup").click()
    await page.getByText("Another root option").click()
    // Select One
    await page.locator("#selectOne").click()
    await page.getByText("Other",{exact: true}).click()
    // Old Style Select Menu
    await page.waitForSelector("#oldSelectMenu")                    // Wait until the dropdown is visible
    await page.locator("#oldSelectMenu").selectOption("Blue")       
    // await page.locator("#oldSelectMenu").selectOption({value: "2"})
    // await page.locator("#oldSelectMenu").selectOption({label: "Yellow"})
    // await page.locator("#oldSelectMenu").selectOption({index: 5})
    // Multiselect drop down
    await page.locator("#react-select-4-input").fill("Green")
    await page.keyboard.press("Enter")
    // await page.locator("#selectMenuContainer > div:nth-child(8) > div >div").click()
    // await page.getByText("Green",{exact:true}).click()           -------------- getting issue here
    // await page.getByText("Blue",{exact:true}).click()
    // Standard multi select
    await page.locator("#cars").selectOption(["Volvo","Audi"])
    await page.waitForTimeout(3000)                                 // Pause execution for 3 seconds
})

// Test Case 2                             
test("Test checkboxes", async ({ page }) => {
    await page.getByText("Elements",{exact:true}).click()
    await page.getByText("Check Box").click() 
    await page.locator(".rc-tree-checkbox").click()   
    await expect(page.locator(".rc-tree-checkbox")).toBeChecked()  

    // html --  <input type="checkbox" id="agree">   
    // const checkboxelement1 = await page.$(#checkbox-id)
    // await checkboxelement1.setChecked(true)
    // await checkboxelement1.setChecked(false)    
})
                       
// Test Case 3                             
test("Test Webtables", async ({ page }) => {
    await page.getByRole('link',{name:"Elements"}).click()
    await page.getByText("Web Tables").click() 

    //rows
    const table = page.locator('.web-tables-wrapper table')
    const rows = table.locator('tbody tr')
    await page.waitForTimeout(3000)
    console.log("Rows count: " + await rows.count())

    //header
    const header = table.locator('thead tr th')
    console.log("Header count: " + await header.count())

    //column
    const column = table.locator('tbody tr td')
    console.log("Column count: " + await column.count())

    //print all rows
    for (let i = 0; i < await rows.count(); i++){
        console.log(await rows.nth(i).innerText())
    }

    //another way to print all rows
    const allData = await rows.allInnerTexts()
    allData.forEach(row => console.log(row))

    //store data in a list
    let data = []
    for (let i = 0; i < await rows.count(); i++){
        data.push(await rows.nth(i).locator('td').allInnerTexts())
    }
    data.forEach(row => row.pop())
    console.log(data)

    // Only kierra@example.com to print
    console.log(await rows.nth(2).locator('td').nth(3).innerText())
})

// Test Case 4    
test.describe('Test suite for selected Scenarios', () =>{
test("Test Simple Alert", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Accept alert
    page.once('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        await dialog.accept()
    })
    await page.locator('#alertButton').click()
})

test("Test Timed Alert", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Accept Timed Alert
    page.once('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        await dialog.accept()
    })
    await page.locator('#timerAlertButton').click()
})

test("Test ConfirmBox OK", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Accept Confirm alert
    page.once('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        await dialog.accept()
    })
    await page.locator('#confirmButton').click()
})

test("Test ConfirmBox Cancel", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Cancel Confirm alert
    page.once('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        await dialog.dismiss()
    })
    await page.locator('#confirmButton').click()
})

test("Test Prompt alert with input", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Prompt alert
    page.once('dialog', async dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        await dialog.accept('Rohit')
    })
    await page.locator('#promtButton').click()
    await expect(page.locator('#promptResult')).toHaveText('You entered Rohit')
})

test("Test Prompt alert without async await in dialog", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()                           
    await page.getByText("Alerts", {exact:true}).click()  
    
    //Prompt alert
    page.once('dialog', dialog => {
        console.log(`Dialog type: ${dialog.type()}`)
        console.log(`Dialog message : ${dialog.message()}`)
        dialog.accept('Rohit').catch(()=>{})
    })
    await page.locator('#promtButton').click()
    await expect(page.locator('#promptResult')).toHaveText('You entered Rohit')
})
})                         

test.only("Test Frames", async ({ page }) => {
    await page.getByText("Alerts, Frame & Windows").click()
    await page.getByText("Frames",{exact:true}).click() 
    console.log(`Total frames : ${await page.frames().length}`)

    // Get frame
    const frame1 = page.frameLocator('#frame1')
    await expect(frame1.locator('#sampleHeading')).toHaveText('This is a sample page')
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
