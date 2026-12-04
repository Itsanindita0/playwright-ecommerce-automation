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

  //verify login with empty fields
  test('Verify login with empty fields',async({page})=>{
    await page.getByRole('button',{name:'Login'}).click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Username is required')

  })

    // TC004 - Verify login with invalid credentials
  test('Verify Login with invalid credentials',async({page}) =>{
    await page.getByPlaceholder('Username').fill("whong_username");
    await page.getByPlaceholder('Password').fill("wrong_password");

    await page.getByRole('button',{name:'Login'}).click();

    await expect(page.locator('[data-test="error"]')).toContainText("Username and password do not match")

  })
    // TC005 - Verify login with locked-out user
  test('Verify Login as a locked out user',async({page})=>{
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');

    await page.getByRole('button',{name:'Login'}).click();

    await expect(page.locator('[data-test="error"]')).toContainText('Sorry, this user has been locked out');
  })

    // TC006 - Verify login with incorrect password
  test('Verify login with incorrect password',async({page}) =>{
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('wrong password');

    await page.getByRole('button',{name:'Login'}).click();

    await expect(page.locator('[data-test="error"]')).toContainText('Username and password do not match');  })


})