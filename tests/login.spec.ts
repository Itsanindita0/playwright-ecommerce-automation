import {test,expect} from '@playwright/test';

test.describe('SauceDemo Login Tests', () => {


  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('TC001 - Login with valid credentials',async({page}) =>{
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.getByText('Products',{exact:true})).toBeVisible();

  })


  test('TC002 - Login with invalid credentials', async ({ page }) => {

    await page.getByPlaceholder('Username').fill('wrong_user');

    await page.getByPlaceholder('Password').fill('wrong_password');

    await page.getByRole('button', { name: 'Login' }).click();

    await expect(
      page.locator('[data-test="error"]')
    ).toBeVisible();

  });


})