// Simple country -> state -> city data
const locationData = {
  india: {
    Gujarat: ["Ahmedabad", "Surat", "Vadodara"],
    Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  },
  usa: {
    California: ["Los Angeles", "San Francisco", "San Diego"],
    Texas: ["Houston", "Dallas", "Austin"],
  },
};

// Disposable email domains
const disposableDomains = [
  "tempmail.com",
  "10minutemail.com",
  "guerrillamail.com",
  "mailinator.com",
];

const form = document.getElementById("registrationForm");

const formErrorsBox = document.getElementById("form-errors");
const formSuccessBox = document.getElementById("form-success");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const age = document.getElementById("age");
const address = document.getElementById("address");
const country = document.getElementById("country");
const state = document.getElementById("state");
const city = document.getElementById("city");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const terms = document.getElementById("terms");
const submitBtn = document.getElementById("submitBtn");

const passwordStrengthText = document.getElementById("passwordStrengthText");

// Helper to set error
function setError(input, message) {
  const errorEl = document.getElementById(input.id + "Error");
  input.classList.add("invalid");
  if (errorEl) errorEl.textContent = message;
}

// Helper to clear error
function clearError(input) {
  const errorEl = document.getElementById(input.id + "Error");
  input.classList.remove("invalid");
  if (errorEl) errorEl.textContent = "";
}

// Validate all fields & return boolean
function validateForm(showTopErrors = true) {
  let isValid = true;
  const errorMessages = [];

  // Clear global boxes
  formErrorsBox.classList.add("hidden");
  formSuccessBox.classList.add("hidden");
  formErrorsBox.textContent = "";
  formSuccessBox.textContent = "";

  // First Name
  if (!firstName.value.trim()) {
    setError(firstName, "First Name is required");
    isValid = false;
    errorMessages.push("First Name is required.");
  } else {
    clearError(firstName);
  }

  // Last Name
  if (!lastName.value.trim()) {
    setError(lastName, "Last Name is required");
    isValid = false;
    errorMessages.push("Last Name is required.");
  } else {
    clearError(lastName);
  }

  // Email
  const emailVal = email.value.trim();
  if (!emailVal) {
    setError(email, "Email is required");
    isValid = false;
    errorMessages.push("Email is required.");
  } else if (!/^\S+@\S+\.\S+$/.test(emailVal)) {
    setError(email, "Enter a valid email address");
    isValid = false;
    errorMessages.push("Email format is invalid.");
  } else {
    // check disposable domain
    const domain = emailVal.split("@")[1]?.toLowerCase();
    if (disposableDomains.includes(domain)) {
      setError(email, "Disposable email domains are not allowed");
      isValid = false;
      errorMessages.push("Disposable email domains are not allowed.");
    } else {
      clearError(email);
    }
  }

  // Phone
  const phoneVal = phone.value.trim();
  if (!phoneVal) {
    setError(phone, "Phone number is required");
    isValid = false;
    errorMessages.push("Phone number is required.");
  } else {
    let expectedCode = null;
    const selectedCountry = country.selectedOptions[0];
    if (selectedCountry && selectedCountry.dataset.code) {
      expectedCode = selectedCountry.dataset.code;
    }
    if (expectedCode && !phoneVal.startsWith(expectedCode)) {
      setError(
        phone,
        `Phone number must start with country code ${expectedCode}`
      );
      isValid = false;
      errorMessages.push(
        `Phone number must start with selected country code ${expectedCode}.`
      );
    } else if (!/^\+?[0-9]{8,15}$/.test(phoneVal)) {
      setError(phone, "Enter a valid phone number");
      isValid = false;
      errorMessages.push("Phone number format is invalid.");
    } else {
      clearError(phone);
    }
  }

  // Age (optional simple validation)
  if (age.value) {
    const ageVal = Number(age.value);
    if (ageVal < 0 || ageVal > 120) {
      setError(age, "Enter a valid age");
      isValid = false;
      errorMessages.push("Age value is not valid.");
    } else {
      clearError(age);
    }
  } else {
    clearError(age);
  }

  // Gender
  const genderInputs = document.querySelectorAll('input[name="gender"]');
  const isGenderSelected = Array.from(genderInputs).some((g) => g.checked);
  if (!isGenderSelected) {
    document.getElementById("genderError").textContent =
      "Gender selection is required";
    errorMessages.push("Gender is required.");
    isValid = false;
  } else {
    document.getElementById("genderError").textContent = "";
  }

  // Password
  if (!password.value) {
    setError(password, "Password is required");
    isValid = false;
    errorMessages.push("Password is required.");
  } else if (password.value.length < 6) {
    setError(password, "Password must be at least 6 characters");
    isValid = false;
    errorMessages.push("Password must be at least 6 characters.");
  } else {
    clearError(password);
  }

  // Confirm Password
  if (!confirmPassword.value) {
    setError(confirmPassword, "Please confirm your password");
    isValid = false;
    errorMessages.push("Confirm Password is required.");
  } else if (confirmPassword.value !== password.value) {
    setError(confirmPassword, "Passwords do not match");
    isValid = false;
    errorMessages.push("Passwords do not match.");
  } else {
    clearError(confirmPassword);
  }

  // Terms
  if (!terms.checked) {
    document.getElementById("termsError").textContent =
      "You must accept Terms & Conditions";
    errorMessages.push("Terms & Conditions must be accepted.");
    isValid = false;
  } else {
    document.getElementById("termsError").textContent = "";
  }

  if (!isValid && showTopErrors) {
    formErrorsBox.classList.remove("hidden");
    formErrorsBox.innerHTML = errorMessages.join("<br />");
  }

  // Enable / disable button
  submitBtn.disabled = !isValid;

  return isValid;
}

// Password strength
function calculatePasswordStrength(pwd) {
  let score = 0;
  if (pwd.length >= 6) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;

  if (!pwd) return { label: "N/A", className: "" };
  if (score <= 1) return { label: "Weak", className: "weak" };
  if (score === 2 || score === 3) return { label: "Medium", className: "medium" };
  return { label: "Strong", className: "strong" };
}

password.addEventListener("input", () => {
  const { label, className } = calculatePasswordStrength(password.value);
  passwordStrengthText.textContent = label;
  passwordStrengthText.className = className;
  validateForm(false);
});

confirmPassword.addEventListener("input", () => validateForm(false));
firstName.addEventListener("input", () => validateForm(false));
lastName.addEventListener("input", () => validateForm(false));
email.addEventListener("input", () => validateForm(false));
phone.addEventListener("input", () => validateForm(false));
age.addEventListener("input", () => validateForm(false));
address.addEventListener("input", () => validateForm(false));
terms.addEventListener("change", () => validateForm(false));

// Gender change
document
  .querySelectorAll('input[name="gender"]')
  .forEach((g) => g.addEventListener("change", () => validateForm(false)));

// Country -> State -> City logic
country.addEventListener("change", () => {
  const selectedCountry = country.value;
  state.innerHTML = `<option value="">Select State</option>`;
  city.innerHTML = `<option value="">Select City</option>`;

  if (locationData[selectedCountry]) {
    Object.keys(locationData[selectedCountry]).forEach((st) => {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      state.appendChild(opt);
    });
  }
  validateForm(false);
});

state.addEventListener("change", () => {
  const selectedCountry = country.value;
  const selectedState = state.value;
  city.innerHTML = `<option value="">Select City</option>`;

  if (locationData[selectedCountry] && locationData[selectedCountry][selectedState]) {
    locationData[selectedCountry][selectedState].forEach((ct) => {
      const opt = document.createElement("option");
      opt.value = ct;
      opt.textContent = ct;
      city.appendChild(opt);
    });
  }
  validateForm(false);
});

city.addEventListener("change", () => validateForm(false));

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ok = validateForm(true);
  if (!ok) return;

  // If everything valid:
  formSuccessBox.classList.remove("hidden");
  formSuccessBox.textContent =
    "Registration Successful! Your profile has been submitted successfully.";

  // Reset form
  form.reset();
  submitBtn.disabled = true;
  passwordStrengthText.textContent = "N/A";
  passwordStrengthText.className = "";

  // Clear any input errors
  document
    .querySelectorAll(".error-message")
    .forEach((el) => (el.textContent = ""));
  document
    .querySelectorAll(".invalid")
    .forEach((el) => el.classList.remove("invalid"));
});
