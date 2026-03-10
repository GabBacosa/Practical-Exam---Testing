# QA Engineer Assessment – SauceDemo Testing

## Overview
This repository contains my submission for the **QA Engineer Assessment**.  
The goal of this project is to demonstrate **manual testing, automation testing, and API testing** to verify that core features of the application work as expected.

The testing was performed on:

- Web Application: https://www.saucedemo.com/
- API: https://jsonplaceholder.typicode.com/

---

# Project Objectives

The project validates the following core functionality:

### Web Application Testing
User Story:

> As a user, I want to add a product to my cart and complete the checkout process so that I can successfully purchase the item.

Acceptance Criteria:

- The user can add products to the cart
- The user can proceed to checkout
- The user can complete the purchase successfully

---

# Testing Scope

## 1. Manual Testing

Manual test cases were created and executed to validate:

- User login
- Add product to cart
- Cart functionality
- Checkout process
- Checkout form validation
- Logout/Login behavior

Testing was also conducted using different test accounts provided by SauceDemo to identify unexpected behavior and bugs.

Test accounts tested:

- `standard_user`
- `locked_out_user`
- `problem_user`
- `performance_glitch_user`
- `error_user`

Observed issues and inconsistencies were documented.

Manual testing documentation includes:

- Test steps
- Expected results
- Actual results
- Pass/Fail status
- Screenshots when applicable

---

# 2. Automation Testing (Playwright)

Automation tests were implemented using **Playwright** to verify the main user flow of the web application.

Automated test coverage includes:

- Login
- Add products to cart
- Cart validation
- Checkout process
- Order completion

Additional automated tests were written to reproduce issues for special user accounts such as:

- `problem_user`
- `performance_glitch_user`
- `error_user`

These tests help verify known edge cases and abnormal application behavior.

---

# 3. API Testing

API testing was performed using the **JSONPlaceholder public API**.

Tested endpoints:

1. `GET /users` – Retrieve all users  
2. `GET /users/1` – Retrieve a specific user  
3. `POST /posts` – Create a new post  
4. `PUT /posts/1` – Update an existing post  

For each endpoint, the following were documented:

- Request details (URL, method, headers, body)
- Response details (status code and response body)
- Short analysis of the results
- Edge or negative test cases

---

# Tools Used

- **Playwright** – End-to-end automation testing  
- **Node.js / JavaScript** – Test scripting  
- **Postman** – API testing  
- **GitHub** – Version control and project submission  
- **SauceDemo** – Test web application  
- **JSONPlaceholder** – API testing environment

---

# Project Structure
# QA Engineer Assessment – SauceDemo Testing

## Overview
This repository contains my submission for the **QA Engineer Assessment**.  
The goal of this project is to demonstrate **manual testing, automation testing, and API testing** to verify that core features of the application work as expected.

The testing was performed on:

- Web Application: https://www.saucedemo.com/
- API: https://jsonplaceholder.typicode.com/

---

# Project Objectives

The project validates the following core functionality:

### Web Application Testing
User Story:

> As a user, I want to add a product to my cart and complete the checkout process so that I can successfully purchase the item.

Acceptance Criteria:

- The user can add products to the cart
- The user can proceed to checkout
- The user can complete the purchase successfully

---

# Testing Scope

## 1. Manual Testing

Manual test cases were created and executed to validate:

- User login
- Add product to cart
- Cart functionality
- Checkout process
- Checkout form validation
- Logout/Login behavior

Testing was also conducted using different test accounts provided by SauceDemo to identify unexpected behavior and bugs.

Test accounts tested:

- `standard_user`
- `locked_out_user`
- `problem_user`
- `performance_glitch_user`
- `error_user`

Observed issues and inconsistencies were documented.

Manual testing documentation includes:

- Test steps
- Expected results
- Actual results
- Pass/Fail status
- Screenshots when applicable

---

# 2. Automation Testing (Playwright)

Automation tests were implemented using **Playwright** to verify the main user flow of the web application.

Automated test coverage includes:

- Login
- Add products to cart
- Cart validation
- Checkout process
- Order completion

Additional automated tests were written to reproduce issues for special user accounts such as:

- `problem_user`
- `performance_glitch_user`
- `error_user`

These tests help verify known edge cases and abnormal application behavior.

---

# 3. API Testing

API testing was performed using the **JSONPlaceholder public API**.

Tested endpoints:

1. `GET /users` – Retrieve all users  
2. `GET /users/1` – Retrieve a specific user  
3. `POST /posts` – Create a new post  
4. `PUT /posts/1` – Update an existing post  

For each endpoint, the following were documented:

- Request details (URL, method, headers, body)
- Response details (status code and response body)
- Short analysis of the results
- Edge or negative test cases

---

# Tools Used

- **Playwright** – End-to-end automation testing  
- **Node.js / JavaScript** – Test scripting  
- **Postman** – API testing  
- **GitHub** – Version control and project submission  
- **SauceDemo** – Test web application  
- **JSONPlaceholder** – API testing environment

---

# Project Structure
qa-test
│
├── e2e
│ ├── standard_user.spec.js
│ ├── problem_user.spec.js
│ ├── performance_glitch_user.spec.js
│ └── error_user.spec.js
│
├── documentation
│ ├── manual_test_cases.xlsx
│ ├── api_test_cases.xlsx
│ └── bug_reports
│
├── package.json
├── playwright.config.js
└── README.md


---

# Running the Automation Tests

## Install dependencies
 npm install
## Install Playwright browsers
 npx playwright install

## Run all tests
 npx playwright test

## Run a specific test file
npx playwright test e2e/problem_user.spec.js


---

# Test Deliverables

This repository includes:

- Manual testing documentation
- API test cases and analysis
- Playwright automation scripts
- Bug observations and edge case testing
