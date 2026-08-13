# Authentication Test Cases

**Module:** Authentication
**Total Cases:** 18
**Last Updated:** August 2026

---

## TC-AUTH-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-001 |
| **Module** | Authentication — Login |
| **Title** | Successful login with valid email and password |
| **Priority** | P1 — Critical |
| **Preconditions** | User account exists in Firebase with email `testuser@glamistry.com` and password `TestUser1!` |
| **Test Data** | Email: `testuser@glamistry.com` / Password: `TestUser1!` |
| **Steps** | 1. Navigate to `/login` 2. Enter valid email in the Email Address field 3. Enter valid password in the Password field 4. Click "Sign In" |
| **Expected Result** | User is authenticated, success toast "Successfully logged in!" appears, user is redirected to `/products` |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-002 |
| **Module** | Authentication — Login |
| **Title** | Login fails with unregistered email address |
| **Priority** | P1 — Critical |
| **Preconditions** | No account exists for `notregistered@glamistry.com` |
| **Test Data** | Email: `notregistered@glamistry.com` / Password: `AnyPass1!` |
| **Steps** | 1. Navigate to `/login` 2. Enter unregistered email 3. Enter any password 4. Click "Sign In" |
| **Expected Result** | Inline error appears beneath the email field: "No account found with this email, Register your account." No redirect occurs. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-003 |
| **Module** | Authentication — Login |
| **Title** | Login fails with correct email but wrong password |
| **Priority** | P1 — Critical |
| **Preconditions** | User account exists for `testuser@glamistry.com` |
| **Test Data** | Email: `testuser@glamistry.com` / Password: `WrongPass9!` |
| **Steps** | 1. Navigate to `/login` 2. Enter registered email 3. Enter incorrect password 4. Click "Sign In" |
| **Expected Result** | Inline error appears beneath password field: "Incorrect password, Confirm your and try again or 'Forget your password'." |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-004 |
| **Module** | Authentication — Login |
| **Title** | Login form prevents submission with empty email field |
| **Priority** | P1 — Critical |
| **Preconditions** | None |
| **Test Data** | Email: _(empty)_ / Password: `AnyPass1!` |
| **Steps** | 1. Navigate to `/login` 2. Leave email field empty 3. Enter any password 4. Click "Sign In" |
| **Expected Result** | Zod validation fires on blur/submit: inline error "Email is required" appears. Form is not submitted. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-005 |
| **Module** | Authentication — Login |
| **Title** | Login form shows validation error for malformed email |
| **Priority** | P2 — High |
| **Preconditions** | None |
| **Test Data** | Email: `notanemail` / Password: `AnyPass1!` |
| **Steps** | 1. Navigate to `/login` 2. Type `notanemail` in the email field 3. Tab to next field (triggering onBlur) |
| **Expected Result** | Inline error: "Please enter a valid email address" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-006 |
| **Module** | Authentication — Login |
| **Title** | Password visibility toggle shows and hides password text |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Password: `TestPass1!` |
| **Steps** | 1. Enter password in the Password field 2. Observe input type is `password` (masked) 3. Click the eye icon button 4. Observe input type changes to `text` 5. Click the eye-off icon button |
| **Expected Result** | Step 3: password text becomes visible. Step 5: password text is masked again. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-007 |
| **Module** | Authentication — Login |
| **Title** | Google Sign-In button is rendered but disabled |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | None |
| **Steps** | 1. Navigate to `/login` 2. Locate the "Continue with Google" button 3. Inspect the button's disabled state 4. Attempt to click the button |
| **Expected Result** | Button is present in the DOM but has `disabled` attribute. No action occurs on click. No error is thrown. |
| **Actual Result** | — |
| **Status** | Not Executed |
| **Notes** | This is a known defect — see BUG-006. |

---

## TC-AUTH-008

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-008 |
| **Module** | Authentication — Login |
| **Title** | Unauthenticated user accessing /cart is redirected to /login |
| **Priority** | P1 — Critical |
| **Preconditions** | User is not logged in (no active session) |
| **Test Data** | None |
| **Steps** | 1. Ensure no user is logged in 2. Navigate directly to `/cart` |
| **Expected Result** | User is redirected to `/login` page |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-009

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-009 |
| **Module** | Authentication — Registration |
| **Title** | Successful registration with all required fields |
| **Priority** | P1 — Critical |
| **Preconditions** | Email address has not been used previously in Firebase |
| **Test Data** | Full Name: `Test User` / Email: `newuser_[timestamp]@test.com` / Password: `SecurePass1` / Confirm Password: `SecurePass1` |
| **Steps** | 1. Navigate to `/register` 2. Enter full name 3. Enter unique email 4. Enter valid password 5. Enter matching confirm password 6. Click "Create Account" |
| **Expected Result** | Account is created in Firebase, success toast "Account created successfully!" appears, user is redirected to `/products`. Welcome email is triggered (no UI assertion required). |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-010

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-010 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails when email is already registered |
| **Priority** | P1 — Critical |
| **Preconditions** | Account exists for `testuser@glamistry.com` |
| **Test Data** | Full Name: `Test User` / Email: `testuser@glamistry.com` / Password: `SecurePass1` / Confirm: `SecurePass1` |
| **Steps** | 1. Navigate to `/register` 2. Fill all fields with data for an existing account 3. Click "Create Account" |
| **Expected Result** | Inline error on email field: "This email is already registered" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-011

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-011 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails when passwords do not match |
| **Priority** | P1 — Critical |
| **Preconditions** | None |
| **Test Data** | Full Name: `Test User` / Email: `unique@test.com` / Password: `SecurePass1` / Confirm Password: `DifferentPass1` |
| **Steps** | 1. Navigate to `/register` 2. Fill all fields 3. Enter different value in Confirm Password 4. Click "Create Account" |
| **Expected Result** | Inline error on confirmPassword field: "Passwords don't match" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-012

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-012 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails with password shorter than 8 characters |
| **Priority** | P1 — Critical |
| **Preconditions** | None |
| **Test Data** | Password: `Short1` (6 characters) |
| **Steps** | 1. Navigate to `/register` 2. Fill name and email 3. Enter `Short1` in password field 4. Tab away from field |
| **Expected Result** | Inline error: "Password must be at least 8 characters" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-013

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-013 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails with password missing uppercase letter |
| **Priority** | P2 — High |
| **Preconditions** | None |
| **Test Data** | Password: `lowercase1` |
| **Steps** | 1. Navigate to `/register` 2. Enter `lowercase1` in password field 3. Tab away |
| **Expected Result** | Inline error: "Password must contain at least one uppercase letter, one lowercase letter, and one number" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-014

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-014 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails with display name shorter than 2 characters |
| **Priority** | P2 — High |
| **Preconditions** | None |
| **Test Data** | Display Name: `A` (1 character) |
| **Steps** | 1. Navigate to `/register` 2. Enter `A` in the Full Name field 3. Tab away |
| **Expected Result** | Inline error: "Display name must be at least 2 characters" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-015

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-015 |
| **Module** | Authentication — Registration |
| **Title** | Registration fails with display name containing numbers |
| **Priority** | P2 — High |
| **Preconditions** | None |
| **Test Data** | Display Name: `John123` |
| **Steps** | 1. Navigate to `/register` 2. Enter `John123` in Full Name 3. Tab away |
| **Expected Result** | Inline error: "Display name can only contain letters and spaces" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-016

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-016 |
| **Module** | Authentication — Logout |
| **Title** | Authenticated user can log out successfully |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in |
| **Test Data** | None |
| **Steps** | 1. Log in as a valid user 2. Open the hamburger menu in the navbar 3. Click "Logout" |
| **Expected Result** | User is logged out. Navbar updates to show "Sign In" link. Session is cleared. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-017

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-017 |
| **Module** | Authentication — Admin Access |
| **Title** | Non-admin user cannot access /admin routes |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in with `role: "user"` (not admin) |
| **Test Data** | Regular user credentials |
| **Steps** | 1. Log in as a regular user 2. Navigate directly to `/admin` |
| **Expected Result** | User is redirected to `/` (home/products page). Admin panel is not rendered. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-AUTH-018

| Field | Detail |
|---|---|
| **Test Case ID** | TC-AUTH-018 |
| **Module** | Authentication — Admin Access |
| **Title** | Admin user can access /admin and sees admin panel |
| **Priority** | P1 — Critical |
| **Preconditions** | User is logged in with `role: "admin"` in Firestore |
| **Test Data** | Admin user credentials |
| **Steps** | 1. Log in as admin user 2. Navigate to `/admin` (or click "Admin Panel" from navbar dropdown) |
| **Expected Result** | Admin dashboard renders. KPI cards (Total Users, Total Products, Total Orders, Total Revenue) are visible. |
| **Actual Result** | — |
| **Status** | Not Executed |
