// cypress/e2e/registration.cy.js

const BASE_URL = "http://localhost:8080/index.html";

describe("Intelligent Registration Form", () => {
  beforeEach(() => {
    cy.visit(BASE_URL);
  });

  // ---------------- Flow A: Negative scenario ----------------
  it("Flow A - Negative scenario (missing Last Name)", () => {
    // 2. Print URL + Title
    cy.url().then((url) => {
      cy.log("Page URL: " + url);
    });
    cy.title().then((title) => {
      cy.log("Page Title: " + title);
    });

    // 3. Fill form (Last Name intentionally skipped)
    cy.get('[data-testid="first-name"]').type("Ayush");
    // Last Name skipped on purpose
    cy.get('[data-testid="email"]').type("ayush@example.com");
    cy.get('[data-testid="country"]').select("India (+91)");
    cy.get('[data-testid="phone"]').type("+911234567890");

    cy.get('[data-testid="age"]').type("20");
    cy.get('[name="gender"][value="male"]').check();
    cy.get('[data-testid="address"]').type("Some address, India");

    cy.get('[data-testid="state"]').select("Gujarat");
    cy.get('[data-testid="city"]').select("Ahmedabad");

    cy.get('[data-testid="password"]').type("Strong@123");
    cy.get('[data-testid="confirm-password"]').type("Strong@123");

    cy.get('[data-testid="terms"]').check();

    // Because Last Name is empty, submit button SHOULD be disabled
    cy.get('[data-testid="submit-btn"]').should("be.disabled");

    // 5. Validate: error for Last Name, field highlighted in red
    cy.get("#lastNameError")
      .should("be.visible")
      .and("contain.text", "Last Name is required");

    cy.get("#lastName").should("have.class", "invalid");

    // 6. Screenshot
    cy.screenshot("error-state");
  });

  // ---------------- Flow B: Positive scenario ----------------
  it("Flow B - Positive scenario (all valid)", () => {
    // Refill complete valid form
    cy.get('[data-testid="first-name"]').type("Ayush");
    cy.get('[data-testid="last-name"]').type("Raj");
    cy.get('[data-testid="email"]').type("ayush.raj@example.com");

    cy.get('[data-testid="country"]').select("India (+91)");
    cy.get('[data-testid="phone"]').type("+919876543210");

    cy.get('[data-testid="age"]').type("20");
    cy.get('[name="gender"][value="male"]').check();
    cy.get('[data-testid="address"]').type("Some valid address");

    cy.get('[data-testid="state"]').select("Gujarat");
    cy.get('[data-testid="city"]').select("Surat");

    cy.get('[data-testid="password"]').type("Strong@123");
    cy.get('[data-testid="confirm-password"]').type("Strong@123");
    cy.get('[data-testid="terms"]').check();

    // Button should now be enabled
    cy.get('[data-testid="submit-btn"]').should("not.be.disabled").click();

    // 5. Validate success message + form reset
    cy.get("#form-success")
      .should("be.visible")
      .and("contain.text", "Registration Successful");

    // fields reset => empty
    cy.get('[data-testid="first-name"]').should("have.value", "");
    cy.get('[data-testid="last-name"]').should("have.value", "");
    cy.get('[data-testid="email"]').should("have.value", "");
    cy.get('[data-testid="phone"]').should("have.value", "");
    cy.get('[data-testid="password"]').should("have.value", "");
    cy.get('[data-testid="confirm-password"]').should("have.value", "");
    cy.get('[data-testid="terms"]').should("not.be.checked");

    // Screenshot
    cy.screenshot("success-state");
  });

  // ---------------- Flow C: Form logic validation ----------------
  it("Flow C - Form logic validation", () => {
    // 1. Change Country → States dropdown should update
    cy.get('[data-testid="country"]').select("India (+91)");
    cy.get('[data-testid="state"]').children().should("contain", "Gujarat");

    cy.get('[data-testid="country"]').select("USA (+1)");
    cy.get('[data-testid="state"]').children().should("contain", "California");

    // 2. Change State → Cities dropdown should update
    cy.get('[data-testid="state"]').select("California");
    cy.get('[data-testid="city"]').children().should("contain", "Los Angeles");

    // 3. Password strength should be validated
    cy.get('[data-testid="password"]').type("abc");
    cy.get("#passwordStrengthText").should("contain.text", "Weak");

    cy.get('[data-testid="password"]').clear().type("Abc123");
    cy.get("#passwordStrengthText").should("contain.text", "Medium");

    cy.get('[data-testid="password"]').clear().type("Strong@123");
    cy.get("#passwordStrengthText").should("contain.text", "Strong");

    // 4. Test wrong Confirm Password → error must appear
    cy.get('[data-testid="confirm-password"]').type("Wrong@123");
    cy.get('[data-testid="first-name"]').type("Test");
    cy.get('[data-testid="last-name"]').type("User");
    cy.get('[data-testid="email"]').type("test.user@example.com");
    cy.get('[data-testid="country"]').select("USA (+1)");
    cy.get('[data-testid="phone"]').type("+11234567890");
    cy.get('[name="gender"][value="male"]').check();
    cy.get('[data-testid="terms"]').check();

    // With mismatch, error should show and button MUST be disabled
    cy.get("#confirmPasswordError")
      .should("be.visible")
      .and("contain.text", "Passwords do not match");
    cy.get('[data-testid="submit-btn"]').should("be.disabled");

    // 5. Fix confirm password → now button should get enabled
    cy.get('[data-testid="confirm-password"]').clear().type("Strong@123");
    // Trigger re-validation
    cy.get('[data-testid="first-name"]').type("X");

    cy.get('[data-testid="submit-btn"]').should("not.be.disabled");
  });
});
