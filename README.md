📌 Intelligent Registration System (Frontend + Validations + Cypress Automation)

A complete, modern Registration System built using HTML, CSS, JavaScript, and fully automated test flows using Cypress.

This project was developed for an assignment and also demonstrates professional-level UI Development, Form Validation, and Automated Testing.

🚀 Features
✅ Frontend (HTML + CSS + JS)

Clean, fully responsive registration UI

Inline validation on every required field

Error messages shown clearly

Invalid fields highlighted in red

Submit disabled until form is valid

Disposable email rejection

Dynamic:

Country → State

State → City

Password Strength Meter (Weak / Medium / Strong)

Success message after submission

Form resets automatically

🤖 Cypress End-to-End Automation
🔹 Flow A – Negative Test

Last Name intentionally missing

Submit button remains disabled

Error message appears

Screenshot captured as error-state.png

🔹 Flow B – Positive Test

All fields valid

Form submits successfully

Success message displayed

Form resets

Screenshot captured as success-state.png

🔹 Flow C – Logic Validation

Country → State auto update

State → City auto update

Password strength meter verified

Wrong confirm password → error shown

Submit disabled until corrected

📁 Project Structure
├── index.html
├── style.css
├── script.js
├── cypress.config.js
├── package.json
├── README.md
│
├── cypress/
│   ├── e2e/registration.cy.js
│   ├── fixtures/example.json
│   ├── support/commands.js
│   └── support/e2e.js
│
└── screenshots/
    ├── error-state.png
    └── success-state.png

🛠️ Installation & Running
1️⃣ Install Dependencies
npm install

2️⃣ Run Local HTTP Server
npx http-server . -p 8080


The app will open at:

http://localhost:8080

3️⃣ Run Cypress UI
npm run cypress:open

🧪 Tech Stack

HTML

CSS

JavaScript

Cypress (Automation)

Node.js → for Cypress

🧑‍💻 Author

Ayush Raj