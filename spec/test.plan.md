# Login Validation Test Plan

## Application Overview

Comprehensive Playwright test plan for the Rahul Shetty Academy e-commerce client login page. Assumes a fresh browser/session and covers the happy path, required-field and format validation, invalid credentials, navigation, and password input behavior.

## Test Scenarios

### 1. Login page validation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Successful login with a registered account

**File:** `tests/login/login-valid.spec.ts`

**Steps:**
  1. Start from a fresh browser session and navigate to https://rahulshettyacademy.com/client/#/auth/login.
    - expect: The page title is "Let's Shop".
    - expect: The "Log in" heading, Email field, Password field, and Login button are visible.
  2. Enter a valid registered email in the Email field.
    - expect: The Email field accepts the value without an unrelated validation error.
  3. Enter the matching valid password in the Password field.
    - expect: The password is entered and visually masked.
  4. Click the Login button.
    - expect: The user is navigated away from the login page.
    - expect: The authenticated shopping/dashboard page and its account-specific UI become available.
    - expect: No login failure message is displayed.

#### 1.2. Blank email and password submission

**File:** `tests/login/login-empty-fields.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: Both input fields are blank and the Login button is enabled.
  2. Click Login without entering credentials.
    - expect: The form does not authenticate.
    - expect: The user remains on the login page.
    - expect: Required-field validation is shown for Email and Password.

#### 1.3. Blank email with valid password

**File:** `tests/login/login-empty-email.spec.ts`

**Steps:**
  1. Navigate to the login page and enter a valid password only.
    - expect: Password is accepted in its field.
  2. Click Login.
    - expect: Authentication is blocked.
    - expect: An Email required/valid email validation message is shown.
    - expect: The user remains on the login page.

#### 1.4. Blank password with valid email

**File:** `tests/login/login-empty-password.spec.ts`

**Steps:**
  1. Navigate to the login page and enter a valid registered email only.
    - expect: Email is accepted in its field.
  2. Click Login.
    - expect: Authentication is blocked.
    - expect: A Password required validation message is shown.
    - expect: The user remains on the login page.

#### 1.5. Invalid email format

**File:** `tests/login/login-invalid-email-format.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The login form is visible.
  2. Enter invalid email values such as "not-an-email", "test@", or "test@domain" and enter any non-empty password.
    - expect: The Email field holds the supplied value.
  3. Click Login for each invalid email value.
    - expect: Login is blocked.
    - expect: A valid-email-format message is shown.
    - expect: No authenticated dashboard is opened.

#### 1.6. Unregistered email with any password

**File:** `tests/login/login-unregistered-email.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The login form is visible.
  2. Enter a syntactically valid email that is not registered, for example with a randomized local part.
    - expect: The Email field holds the generated value.
  3. Enter a non-empty password and click Login.
    - expect: Login fails.
    - expect: A clear authentication failure message or incorrect-credentials message is displayed.
    - expect: The user remains on the login page.
    - expect: A registered account is not unexpectedly opened.

#### 1.7. Registered email with incorrect password

**File:** `tests/login/login-wrong-password.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The login form is visible.
  2. Enter a known valid registered email.
    - expect: The Email field accepts the value.
  3. Enter an intentionally incorrect password and click Login.
    - expect: Login fails.
    - expect: An incorrect-password or incorrect-credentials message is displayed.
    - expect: The user remains on the login page.
    - expect: The Password field is cleared or masked according to the application's established behavior.

#### 1.8. Whitespace and leading/trailing-space credentials

**File:** `tests/login/login-whitespace.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The login form is visible.
  2. Enter a valid email surrounded by leading and trailing spaces, enter a valid password, and submit.
    - expect: The application either trims the email and authenticates successfully or clearly rejects/validates the whitespace; the behavior must be consistent and never expose a generic false failure.
  3. Repeat with only whitespace in both fields.
    - expect: The form treats the values as empty or invalid and blocks login.
    - expect: No authenticated page is opened.

#### 1.9. Password masking and field interaction

**File:** `tests/login/login-password-masking.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The login form is visible.
  2. Type a password into the Password field.
    - expect: The password field is active.
    - expect: The value is masked and not exposed as readable text.
    - expect: The browser field type is password or its equivalent.
  3. Use keyboard navigation to move focus between Email and Password.
    - expect: Both fields remain usable by keyboard.
    - expect: Enter in the Password field can trigger the normal login action.

#### 1.10. Forgot password and registration links

**File:** `tests/login/login-secondary-links.spec.ts`

**Steps:**
  1. Navigate to the login page.
    - expect: The Forgot password? and Register here controls are visible.
  2. Click Forgot password?.
    - expect: The browser navigates to the password-reset route.
    - expect: A password-reset heading or form is displayed.
  3. Navigate back to login or reload it.
    - expect: The login form is visible again.
  4. Click Register or Register here.
    - expect: The browser navigates to the registration route.
    - expect: The registration heading or form is displayed.
