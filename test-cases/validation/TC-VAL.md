# Validation Test Cases

**Module:** Form Validation (Zod schemas — login, registration, checkout, admin product form)
**Total Cases:** 16
**Last Updated:** August 2026

---

## Registration Form Validation

---

## TC-VAL-001

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-001 |
| **Module** | Validation — Registration |
| **Title** | Display name at minimum boundary (2 characters) is accepted |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Display Name: `Jo` (2 chars) |
| **Steps** | 1. Enter `Jo` in the Full Name field 2. Tab to next field |
| **Expected Result** | No validation error. Field accepted. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-002

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-002 |
| **Module** | Validation — Registration |
| **Title** | Display name below minimum boundary (1 character) is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Display Name: `J` (1 char) |
| **Steps** | 1. Enter `J` in the Full Name field 2. Tab to next field |
| **Expected Result** | Inline error: "Display name must be at least 2 characters" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-003

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-003 |
| **Module** | Validation — Registration |
| **Title** | Display name at maximum boundary (50 characters) is accepted |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Display Name: `Abcdefghijklmnopqrstuvwxyzabcdefghijklmnopqrstuvwx` (50 chars, letters only) |
| **Steps** | 1. Enter 50-character name 2. Tab to next field |
| **Expected Result** | No validation error |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-004

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-004 |
| **Module** | Validation — Registration |
| **Title** | Display name above maximum boundary (51 characters) is rejected |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Display Name: 51-character alphabetic string |
| **Steps** | 1. Enter 51-character name 2. Tab to next field |
| **Expected Result** | Inline error: "Display name must be less than 50 characters" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-005

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-005 |
| **Module** | Validation — Registration |
| **Title** | Display name with numbers is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Display Name: `User123` |
| **Steps** | 1. Enter `User123` in Full Name 2. Tab away |
| **Expected Result** | Inline error: "Display name can only contain letters and spaces" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-006

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-006 |
| **Module** | Validation — Registration |
| **Title** | Password at minimum boundary (8 characters, valid complexity) is accepted |
| **Priority** | P1 — Critical |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Password: `Secure1!` (8 chars, upper, lower, number) |
| **Steps** | 1. Enter `Secure1!` as password 2. Tab away |
| **Expected Result** | No validation error on password field |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-007

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-007 |
| **Module** | Validation — Registration |
| **Title** | Password one below minimum boundary (7 characters) is rejected |
| **Priority** | P1 — Critical |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Password: `Secur1!` (7 chars) |
| **Steps** | 1. Enter `Secur1!` as password 2. Tab away |
| **Expected Result** | Inline error: "Password must be at least 8 characters" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-008

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-008 |
| **Module** | Validation — Registration |
| **Title** | Password missing uppercase letter is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Password: `secure1!` (no uppercase) |
| **Steps** | 1. Enter `secure1!` 2. Tab away |
| **Expected Result** | Inline error: "Password must contain at least one uppercase letter, one lowercase letter, and one number" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-009

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-009 |
| **Module** | Validation — Registration |
| **Title** | Password missing number is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Password: `SecurePass` (no number) |
| **Steps** | 1. Enter `SecurePass` 2. Tab away |
| **Expected Result** | Inline error about missing number in password |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-010

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-010 |
| **Module** | Validation — Registration |
| **Title** | Valid Nigerian phone number format is accepted |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Phone: `+2348012345678` |
| **Steps** | 1. Enter `+2348012345678` in phone field 2. Tab away |
| **Expected Result** | No validation error |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-011

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-011 |
| **Module** | Validation — Registration |
| **Title** | Phone number shorter than 10 digits is rejected |
| **Priority** | P2 — High |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Phone: `+23480` (7 chars) |
| **Steps** | 1. Enter `+23480` in phone field 2. Tab away |
| **Expected Result** | Inline error: "Phone number must be at least 10 digits" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-012

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-012 |
| **Module** | Validation — Registration |
| **Title** | Phone field is optional — blank phone is accepted |
| **Priority** | P3 — Medium |
| **Preconditions** | Navigate to `/register` |
| **Test Data** | Phone: _(empty)_ |
| **Steps** | 1. Leave phone field empty 2. Fill all other required fields 3. Submit form |
| **Expected Result** | No validation error on phone field. Account creation proceeds. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Login Form Validation

---

## TC-VAL-013

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-013 |
| **Module** | Validation — Login |
| **Title** | Empty email shows validation error |
| **Priority** | P1 — Critical |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Email: _(empty)_ |
| **Steps** | 1. Leave email empty 2. Click Sign In |
| **Expected Result** | Inline error: "Email is required" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-014

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-014 |
| **Module** | Validation — Login |
| **Title** | Empty password shows validation error |
| **Priority** | P1 — Critical |
| **Preconditions** | Navigate to `/login` |
| **Test Data** | Password: _(empty)_ |
| **Steps** | 1. Enter valid email 2. Leave password empty 3. Click Sign In |
| **Expected Result** | Inline error: "Password is required" |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## Admin Product Form Validation

---

## TC-VAL-015

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-015 |
| **Module** | Validation — Admin Product |
| **Title** | Add product fails with negative price |
| **Priority** | P2 — High |
| **Preconditions** | Logged in as admin. "Add Product" dialog open. |
| **Test Data** | Price: `-100` |
| **Steps** | 1. Open Add Product dialog 2. Enter `-100` in price field 3. Click Add Product |
| **Expected Result** | Toast error: "Valid price is required". Product is not saved. |
| **Actual Result** | — |
| **Status** | Not Executed |

---

## TC-VAL-016

| Field | Detail |
|---|---|
| **Test Case ID** | TC-VAL-016 |
| **Module** | Validation — Admin Product |
| **Title** | Add product fails with invalid image URL format |
| **Priority** | P3 — Medium |
| **Preconditions** | Logged in as admin. "Add Product" dialog open. |
| **Test Data** | Image URL: `not-a-url` |
| **Steps** | 1. Open Add Product dialog 2. Enter `not-a-url` in the image URL field 3. Observe Add Product button state |
| **Expected Result** | Inline message "Please enter a valid image URL ending with .jpg, .png, etc." Add Product button is disabled while URL is invalid. |
| **Actual Result** | — |
| **Status** | Not Executed |
