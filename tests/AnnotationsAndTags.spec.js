import { test } from "@playwright/test";

test.skip('test One', async(page) =>{

});
test('not yet ready', async(page) =>{
    test.fail();
})
test.fixme('test to be fixed', async(page) =>{

})

test('slow test', async(page) =>{
    test.slow();
})

// test.only('focus on this test', async(page) =>{

// })
//tags
test.only('test login page @smoke', async(page) =>{

})