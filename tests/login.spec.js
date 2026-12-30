import {test, expect} from '@playwright/test';

test('should login with valid credentials', async ({page}) => {
  await page.goto('https://www.saucedemo.com/');
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await page.close();
});

test('css selector',async ({page})=>{
  await page.goto("https://the-internet.herokuapp.com/login");
  
  const user=page.locator("#username");
  const password=page.getByRole('textbox', {name: 'password'});
  const login=page.locator("button[type='submit']");
  await user.fill('tomsmith');
  await password.fill('SuperSecretPassword!');
  console.log("username count: "+await user.count());
  console.log("password count: "+await password.count());
  console.log("login count: "+await login.count());
  console.log(await page.getByText("Login Page").textContent());
  await login.click();
  
  
  await expect(page.locator('h2')).toHaveText("Secure Area");
  // await expect(page).toHaveTitle("The Internet")----->to check whether the title is correct or not;

});

test('Input field',async({page})=>{
     await page.goto("https://www.google.com/");
     await page.getByRole('textbox', {name: 'Search'}).fill("Playwright");



   

});
test('Add button',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");
  const button=page.getByText("Add Element");
  for(let i=0;i<5;i++){
    await button.click();
  }
  const deleteb=page.getByText("Delete");
  console.log("Delete button count: "+await deleteb.count());
  await expect(deleteb).toHaveCount(5);
  await deleteb.nth(2).click();
  await deleteb.last().click();
  console.log("Delete button count After deletion: "+await deleteb.count());
  await expect(deleteb).toHaveCount(3);

});
test('checkbox',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/checkboxes");
  const checkbox1=page.getByRole('checkbox').nth(0);
  const checkbox2=page.getByRole('checkbox').last();
  await checkbox2.check();
  console.log("Checkbox1 is checked: "+await checkbox1.isChecked());
  console.log("Checkbox2 is checked: "+await checkbox2.isChecked());
  await expect(checkbox1).not.toBeChecked();
  await expect(checkbox2).toBeChecked();

});
test('radio button',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/radio_buttons");
  const radio1=page.getByRole('radio',{name:'red'});
  const radio2=page.getByRole('radio').nth(1);
  const radio3=page.getByRole('radio',{name:'green'});
  console.log( "Radio1 is checked :"+await radio1.isChecked());
  await radio1.check();
  await expect(radio1).toBeChecked();//----->expect() takes a locator and checks whether it is checked or not;
  await expect(radio2).not.toBeChecked();
   

});

test('dropdown',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/dropdown");
  const dropdown=page.getByRole('combobox');
  await dropdown.selectOption("1");
  await expect(dropdown).toHaveValue("1");
 await dropdown.selectOption({label: "Option 2"});
  await expect(dropdown).toHaveValue("2");
  await expect(dropdown.locator('option:checked')).toHaveText("Option 2");
  
});
test('synchronization',async({page})=>{
  await page.goto("https://the-internet.herokuapp.com/");
  await page.waitForUrl("https://the-internet.herokuapp.com/");
});

