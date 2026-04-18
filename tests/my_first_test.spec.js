const { test, expect } = require('@playwright/test');
const { hello, helloworld } = require('./demo/hello');

// test('My first test', async () => {
//   console.log(hello());
//   console.log(helloworld());

//   expect(hello()).toBe('hello'); // adjust based on your function
// });

test('My second test', async({page}) =>{
   await  page.goto('https://google.com').click
   await expect(page).toHaveTitle('Google')
})
