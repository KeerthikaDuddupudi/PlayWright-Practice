import {test,expect} from '@playwright/test'
//Task1
test('Dynamic Button',async({page})=>{
 await page.goto(" https://www.uitestingplayground.com/textinput");
 const tinput=page.locator("#newButtonName");
 const button=page.locator("#updatingButton");
 await tinput.fill("Confirm Registration");
 await button.click();
 await expect(button).toHaveText("Confirm Registration");
 await expect(button).toBeVisible();
});


//Task2
test('Fetching',async({page})=>{
    await page.goto(" https://www.uitestingplayground.com/ajax");
    const button=page.locator("#ajaxButton");
    await button.click();
    const message=page.locator (".bg-success");
    await expect(message).toBeVisible({timeout:25000});
    await expect(page.getByText("Data loaded with AJAX get request.")).toBeVisible(); 
    //await expect(page.getByText("Data loaded with AJAX get request.")).toBeVisible();
    



});



//Task3
test('Product Information',async({page})=>{
    await page.goto(" https://automationexercise.com/products");
    await expect(page.getByText("All Products")).toBeVisible();
    const prod1=page.locator(".features_items .product-image-wrapper").first();
    await prod1.getByRole("link",{name:"View Product"}).click();
    const prodName=page.locator(".product-information h2");
    await expect(prodName).toBeVisible();
    const prodPrice=page.locator(".product-information span span");
    await expect(prodPrice).toBeVisible();
    await expect(page.getByText("Availability:")).toBeVisible();
    await expect(page.getByText("Brand:")).toBeVisible();

});

//Task 4
test('Documentation',async({page})=>{
    await page.goto("https://automationexercise.com/test_cases");
    await expect(page).toHaveURL(/test_cases/);
    await expect(page.getByRole("heading",{name:"Test Cases",exact:true})).toBeVisible();
    await expect(page.getByText("Test Case 1:")).toBeVisible();
    await expect(page.getByText("Test Case 6:")).toBeVisible();
    console.log(await page.title());

});