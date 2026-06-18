import {test} from "@playwright/test";
test("To launch PVR Cinemas",async({page})=>{
   //launching the Website
    await page.goto("https://www.pvrcinemas.com/")
    await page.waitForTimeout(2000)
    //selecting the Location
     await page.locator('(//div[@class="cities-names"])[4]').click()
    //selcting the Movie
     await page.locator('//span[text()="Select Movie"]').click()
    await page.locator(`//li[@class='p-dropdown-item']/span[text()="BACKROOMS"]`).click()
    //select the date
    await page.locator(`//span[text()='Today']`).click()
 
    await page.waitForTimeout(2000)
    //select cinemas
    await page.locator(`//span[text()='PVR Superplex Forum Mall Kanakapura Road']`).click()
 await page.waitForTimeout(2000)
 //select Time
 await page.locator(`//span[text()='09:45 PM']`).click()
 //Click on Book Button
 await page.locator(`//button[@type='submit']/span[text()='Book']`).click()
 //Accteping the Dialog box
 await page.locator(`//div[@class='d-flex justify-content-center']/button[text()='Accept']`).click()
 await page.locator(`//button[text()='Accept']`).click()
 //Select Seat
await page.locator(`//span[@id='PC.CLASSIC PLUS ROWS|C:7']`).click()

await page.locator(`//span[@id='PC.CLASSIC PLUS ROWS|C:8']`).click()
//Print the Total Fare
const bill =await page.locator(`(//div[@class='ticket-price']/p)[1]`).textContent()
console.log(bill)
 //await page.locator(`//button[text()='Proceed']`).click()

 await page.waitForTimeout(2000)
})