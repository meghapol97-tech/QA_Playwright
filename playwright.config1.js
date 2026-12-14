// @ts-check
import { defineConfig, devices } from '@playwright/test';
import { on } from 'node:cluster';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  retries :1,        //It will retry the failed testcase once
  workers : 3,   //it will run all test files on 3 browsers
  timeout: 10*1000,  //It will applicable for every step
  expect: {          //It will appicable for assertion validations
  timeout: 10*1000, 
 
  },

  

  reporter : 'html',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
 // retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
 // workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */

  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
 // use: {
   //   browserName : 'chromium',
   //      headless: false,
   // trace: 'retain-on-failure' ,
      

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'],
        headless: false,
       // screenshot: 'on',  
        trace: 'retain-on-failure' ,       // It will help to capture log/report
        ignoreHTTPSErrors:true   //To access the SSL certification error    
    }
    },

    {
    name: 'safari',
    use : {
      browserName : 'webkit',
      headless: true,
      trace: 'retain-on-failure' , 
    }

    }
  ],

});

