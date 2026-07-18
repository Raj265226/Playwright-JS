# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\Apitest.test.js >> Add booking
- Location: tests\Apitest.test.js:5:1

# Error details

```
Error: apiRequestContext.post: getaddrinfo ENOTFOUND restful-booker.herokuapp.com
Call log:
  - → POST https://restful-booker.herokuapp.com/booking
    - user-agent: Playwright/1.61.1 (x64; windows 10.0) node/20.1
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - Content-Type: application/json
    - content-length: 163

```

# Test source

```ts
  1  | import { test, expect, request } from '@playwright/test'
  2  | const baseURL = 'https://restful-booker.herokuapp.com/booking'
  3  | 
  4  | //Post
  5  | test('Add booking', async ({request})=>{
> 6  |     const _response = await request.post(`${baseURL}`,{
     |                                     ^ Error: apiRequestContext.post: getaddrinfo ENOTFOUND restful-booker.herokuapp.com
  7  |         data: {
  8  |             "firstname" : "Roh",
  9  |             "lastname" : "San",
  10 |             "totalprice" : 126,
  11 |             "depositpaid" : true,
  12 |             "bookingdates" : {
  13 |                 "checkin" : "2020-01-01",
  14 |                 "checkout" : "2024-01-01"
  15 |             },
  16 |             "additionalneeds" : "Dinner"
  17 |         }, 
  18 |         headers: {
  19 |             'Content-Type': 'application/json'
  20 |         }
  21 |     })
  22 |     expect(_response.status()).toBe(200)
  23 |     expect(_response.ok()).toBeTruthy()
  24 |     console.log((await _response.body()).toString)
  25 | })
```