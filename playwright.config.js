// @ts-check 
const { devices } = require('@playwright/test'); 
// config ia variable holding the configuration settings for playwright test 
// runner 
const config = { 
  //specifying the folder where the test files are located 
  testDir: './tests', 
  //number of times to retry 
  retries :0,   
  /* Maximum time one test can run for. */    
  timeout: 30 * 1000, 
  expect: {      /* Assertion timeout */ 
    timeout: 5000   }, 
  //generates the test execution report in the specified formate 
  reporter: 'html', 
  /* Shared settings for all the projects below. See 
https://playwright.dev/docs/api/class-testoptions. */ 
  use: { 
    //setting the browser type 
    //browserName : 'chromium', 
    browserName : 'firefox', 
    //browserName : 'webkit',   //safari  
    //specifying headless mode 
    headless : false, 
    //screenshot settings 
    screenshot : 'on', 
    //trace settings 
    trace : 'on',//off,on     
  }, }; 
// exporting the config variable which is available throughout the Project 
module.exports = config; 