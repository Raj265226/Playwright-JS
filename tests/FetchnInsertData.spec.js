import { test, expect } from '@playwright/test'
import { create_user , get_source_users } from '../dbHelper.js';

test.only('Test fetch data', async ()=>{
    const data = await get_source_users();
    console.log(JSON.stringify(data, null, 4))
})

test('Test Create data', async ()=>{
    await create_user(5,'Rohan','rohan@xyz.com')
    console.log('Successfully inserted')
})