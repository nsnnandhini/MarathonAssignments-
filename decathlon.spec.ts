import {test} from "@playwright/test";
test("To launch Decathlon",async({page})=>{
   //launching the Website
    await page.goto("https://www.decathlon.in/")
    await page.waitForTimeout(2000)
    //Enter shoes in Search box
    await page.locator('//input[@type="search"]').fill("shoes")
    await page.waitForTimeout(2000)
    await page.locator('//input[@type="search"]').press("Enter")
    await page.waitForTimeout(2000)
    //select Sport
    await page.locator(`//span[text()="Sport"]`).click()
    await page.waitForTimeout(2000)
    //select the checkbox Running
    await page.locator(`//input[@data-test-id="filter-checkbox-sport_pratice_en-Running"]`).click()
   //select the checkbox Gender
   await page.locator(`//span[text()="Gender"]`).click()
   await page.locator(`//input[@data-test-id='filter-checkbox-gender_id_en-MEN']`).click()
  await page.locator(`//span[text()="Size"]`).click()
  await page.locator(`//label[@data-test-id="filter-item-indian_size-10.5"]`).click()
 //Sort by Highest Discount
 await page.locator(`//span[text()="Most relevant"]`).click()
 await page.waitForTimeout(2000)
 await page.locator(`//span[text()="Highest discount "]`).click()
 await page.locator(`(//img[@data-test-id="product-card-product-image:img"])[1]`).click()
 //console.log(bill)
 await page.waitForTimeout(5000)
 await page.locator(`//button[@data-test-id="pdp-size-option-button-8.5"]`).click()
 await page.waitForTimeout(2000)
 await page.locator(`//span[text()="Add to cart"]`).click()
 await page.waitForTimeout(2000)
 await page.locator(`//span[@data-test-id="header-desktop:cart-count-badge"]`).click()
 await page.waitForTimeout(2000)
 const bill=await page.locator(`//span[@data-test-id="cart:product-selling-price"]`).textContent()

 await page.waitForTimeout(2000)
 console.log(bill)

})