//Declare require import package 
const {test} = require('@playwright/test');

/* Script with default page objects */ 
test('First page',async ({browser})=> { 
      //Open new fresh page this are default behavior in playwright 
       const context = await browser.newContext(); 
      //Create a new page in the fresh context  
       const page = await context.newPage(); 
      //Navigate to url 
      await page.goto('https://gmail.com'); 
      // Expect a title "to contain" a substring. 
      console.log('Title:', await page.title()); 
      await expect(page).toHaveTitle('Gmail'); 
    }); 
 
/*  script with page object destructuring   */   
test('First page destructuring',async ({page})=> { 
      //Navigate to url 
      await page.goto('https://www.google.com'); 
       
      // This code runs after every test 
       console.log('Title:', await page.title()); 
 
      // Expect a title "to contain" a substring. 
      await expect(page).toHaveTitle('Google'); 
       
    }); 