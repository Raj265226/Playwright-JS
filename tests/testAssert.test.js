import { test, expect } from '@playwright/test'

test('Launch website', async ({page}) => {
    await page.goto('https://demoqa.com/text-box')
    await expect(page.locator("#userName")).toBeVisible()           // Checks whether an element is visible
    await expect(page.locator("#output")).toBeHidden()              // Checks whether an element is hidden
    await expect(page.locator("#submit")).toBeEnabled()             // Checks whether an element is enabled
    await expect(page.locator("#userName")).toHaveJSProperty("value","")
    await expect(page.locator("#userName")).toBeEditable()          // Verifies an input field is editable
    await expect(page.locator("#userName")).toBeEmpty()             // Verifies an input field is empty
    await expect(page.locator("#userName")).toHaveClass(" mr-sm-2 form-control")
    await expect(page.locator("#userName")).toHaveAttribute("placeholder","Full Name")
    await expect(page.locator("#userName")).toHaveId("userName")
    await expect(page).toHaveTitle('demosite')
    await expect(page.locator("input")).toHaveCount(2)
    await expect(page).toHaveScreenshot()
    const username = await page.locator("#userName").isVisible()
    expect(username).toBeTruthy()
    const count = await page.locator("input").count()
    expect(count).toBe(2)

//-------------Add data--------------
    await page.getByPlaceholder("Full Name").fill("Rohit Santra")                    
    await page.locator("#userEmail").fill("rohit@xyz.com")                           
    await page.getByRole("textbox", { name: "Current Address" }).fill("Kolkata")     
    await page.locator("#permanentAddress").fill("West Bengal")                      
    await page.getByText("Submit").click()   
//-------------Data added--------------
    await expect(page.locator("#name")).toHaveText("Name:Rohit Santra") // After clicking Submit
    await expect(page.locator("#name")).toContainText("Rohit Santra")
    const name = await page.locator("#name").textContent()
    expect(name).toContain("Rohit")
    const email = await page.locator("#email").textContent()
    expect(email).toMatch(/xyz\.com/)
    // await expect(page).toHaveScreenshot()                           // visual regression assertion
    await expect(page.locator("#userName")).toHaveValue("Rohit Santra")
    await expect(page.locator("#userName")).toHaveJSProperty("value","Rohit Santra")
    await expect(page.locator("#userName")).toHaveCSS("display","block")
// other assertions 
    // expect({name:"Rohit"}).toEqual({name:"Rohit"})
    // const names = ["Rohit","Raj","Amit"];
    // expect(false).toBeFalsy()
    // expect(null).toBeNull()
    // const user = "Rohit";
    // expect(user).toBeDefined()
    // let user;
    // expect(user).toBeUndefined()
    // expect(10).toBeGreaterThan(5)
    // expect(5).toBeLessThan(10)
})

//https://demoqa.com/buttons
    //await expect(page.locator("#disabledButton")).toBeDisabled()    // Checks whether an element is disabled

//https://demoqa.com/checkbox
// await page.locator(".rct-checkbox").first().click();
// await expect(page.locator("input[type='checkbox']").first()).toBeChecked()