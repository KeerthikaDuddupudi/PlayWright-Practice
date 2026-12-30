import { test, expect } from "@playwright/test";

test('loginwebsite',async({page})=>{
    await page.goto("https://demoqa.com/text-box");
    const name=page.getByRole("textbox").first();
    const email=page.getByRole("textbox").nth(1);
    const caddress=page.getByRole("textbox").nth(2);
    const paddress=page.getByRole("textbox").last();
    const submit=page.getByRole("button");
    await name.fill("keerthika");
    await email.fill("test@gmail.com");
    await caddress.fill("Bhimavaram");
    await paddress.fill("AP");
    await submit.click();
    const output=page.locator("#output"); 
    await expect.soft(output).toContainText("keerthika");
    await expect.soft(output).toContainText("test@gmail.com");
    await expect.soft(output).toContainText("Bhimavaram");
    await expect.soft(output).toContainText("AP");
});
test('checkboxes1',async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/checkboxes");
   const checkbox1=page.getByRole('checkbox').nth(0);
  const checkbox2=page.getByRole('checkbox').last();
  await checkbox1.check();
  await checkbox2.check();
  await expect(checkbox1).toBeChecked();
  await expect(checkbox2).toBeChecked();
  await checkbox1.uncheck();
  await expect(checkbox1).not.toBeChecked();
  await expect(checkbox2).toBeChecked();
  console.log("Is checkbox1 selected: "+await checkbox1.isChecked());
  console.log("Is checkbox2 selected: "+await checkbox2.isChecked());

});
test('registration',async({page})=>{
    await page.goto("https://demoqa.com/automation-practice-form");
    const name="keerthika";
    const lastname="Duddupudi";
    const email="test@gmail.com";
    const gender="Female";
    const mobile="1234567890";
    const dob="10 May,2006";
    const subject=["Maths", "English", "Physics"];
    const hobbies=["Sports"];
    const address="Bhimavaram";
    const state="NCR";
    const city="Delhi";
    await page.getByPlaceholder("First Name").fill(name);
    await page.getByPlaceholder("Last Name").fill(lastname);
    await page.locator("#userEmail").fill(email);
    await page.getByText(gender).check();
    await page.getByPlaceholder("Mobile Number").fill(mobile);
    await page.locator("#dateOfBirthInput").click();
    await page.locator(".react-datepicker__year-select").selectOption("2006");
    await page.locator(".react-datepicker__month-select").selectOption("4");
    await page.locator(".react-datepicker__day--010:not(.react-datepicker__day--outside-month)").click();
   for(let i=0;i<subject.length;i++){
    await page.locator("#subjectsInput").fill(subject[i]);
    const suggestion=page.getByRole('option',{ name: subject[i] });
    await expect(suggestion).toBeVisible();
    await suggestion.click();
   }
await page.locator("#subjectsInput").press("Escape");
    for(let i=0;i<hobbies.length;i++){
     await page.getByRole('checkbox',{ name: hobbies[i] }).check();
    }
    
    await page.getByPlaceholder("Current Address").fill(address);
    await page.locator("#react-select-3-input").fill(state);
    await page.keyboard.press('Enter');

    await page.locator("#react-select-4-input").fill(city);
    await page.keyboard.press('Enter');
    await page.getByRole('button',{ name: 'Submit' }).click();
    const output=page.locator(".table-responsive");
    await expect(output).toBeVisible();
    await expect(output).toContainText(name);
    await expect(output).toContainText(lastname);
    await expect(output).toContainText(email);
    await expect(output).toContainText(gender);
    await expect(output).toContainText(mobile);
    await expect(output).toContainText(dob);
   for(let i=0;i<subject.length;i++){
    await expect(output).toContainText(subject[i]);

   }
   for(let i=0;i<hobbies.length;i++){
    await expect(output).toContainText(hobbies[i]);
   }
    
    await expect(output).toContainText(address);
    await expect(output).toContainText(state);
    await expect(output).toContainText(city);

});
  