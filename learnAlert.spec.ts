import {test} from "@playwright/test";
test("To handle Alert",async({page})=>{
    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
    await page.waitForTimeout(2000)

    page.on('dialog',async(alert)=>{
        console.log(alert.type())
        alert.accept()
        alert.message()
    
    })
const frame= page.frameLocator('#iframeResult')
await frame.locator('//button[text()="Try it"]').click();

})