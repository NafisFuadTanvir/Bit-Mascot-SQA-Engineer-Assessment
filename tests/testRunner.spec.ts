import {Page,test,expect} from '@playwright/test';
import { Loginpage } from "../pages/Loginpage";
import { log } from 'console';
let page: Page;

test.beforeAll(async ({ browser }) => {
    page = await browser.newPage();
});

test.afterAll(async () => {
    await page.close();
});


test("user can login with valid credentials", async () => {
const loginpage= new Loginpage(page);
loginpage.login("standard_user","secret_sauce")

await expect(page.locator('.app_logo')).toHaveText('Swag Labs');
 })

test("add and verify products in cart", async () => {
 await page.getByRole("button",{name:"Add to cart"}).nth(0).click()
 await page.locator(".shopping_cart_link").click()
await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');

})

test("user can logout successfully", async () => {
  await page.getByRole("button",{name:"Open Menu"}).click()
  await page.getByRole("link",{name:"Logout"}).click()
  await expect(page.getByRole("button",{name:"Login"})).toBeVisible()
  await page.pause()
})