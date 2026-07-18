import { test, expect } from '@playwright/test'
import { auto } from 'auto-playwright'
const baseURL = 'http://216.10.245.166'

//Post
test('Add Library', async ({request})=>{
    const _response = await request.post(`${baseURL}/Library/Addbook.php`,{
        data: {
                "name": "Learn UI Automation with Java",
                "isbn": "bcd",
                "aisle": "264",
                "author": "Raj"
                }
    })
    expect(_response.status()).toBe(200)
    expect(_response.ok()).toBeTruthy()
    console.log((await _response.body()).toString())
})

//Get
test.only('Get Books', async ({request})=>{
    const author = "Raj"
    const _response = await request.get(`${baseURL}/Library/GetBook.php`,{
        params: {
                "AuthorName": `${author}`
                }
    })
    expect(_response.status()).toBe(200)
    console.log(await _response.json())
})