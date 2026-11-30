const { test, expect } =
require('@playwright/test');

const LoginPage =
require('../pages/LoginPage');

test('Verify User Login',
async ({ page }) => {

    await page.goto(
     'https://practicetestautomation.com/practice-test-login/'
    );

    const loginPage =
        new LoginPage(page);

    await loginPage.login(
        'student',
        'Password123'
    );

    await expect(page)
        .toHaveURL(
            /logged-in-successfully/
        );
});