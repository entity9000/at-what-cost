/* Petition Variables */
let signatureCount = 1248;
const signatureTarget = 5000;
let hasSigned = false; // Tracks whether the user has already signed during the current page session.


/* Select Form Elements */
const signatureForm = document.getElementById("signature-form");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const postalCode = document.getElementById("postal-code");
const consent = document.getElementById("consent");
const submitButton = document.querySelector(".submit-button");
const formMessage = document.getElementById("form-message");


/* Select Error Messages */
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const postalError = document.getElementById("postal-error");
const consentError = document.getElementById("consent-error");


/* Select Petition Statistics */
const signatureCountText = document.getElementById("signature-count");
const petitionProgress = document.getElementById("petition-progress");
const progressPercentage = document.getElementById("progress-percentage");
const remainingSignatures = document.getElementById("remaining-signatures");


/* Full Name Validation */
function validateName() {
    if (fullName.value.trim() === "") { // Prevents users from submitting an empty name or only spaces.
        nameError.textContent = "Please enter your full name.";
        fullName.classList.add("invalid"); // Applies the error styling defined in CSS.
        fullName.setAttribute("aria-invalid", "true"); // Helps assistive technologies identify an invalid field.
        return false;
    } else {
        nameError.innerHTML = "";
        fullName.classList.remove("invalid");
        fullName.setAttribute("aria-invalid", "false");
        return true;
    }
}


/* Email Validation */
function validateEmail() {
    if (email.value.trim() === "") {
        emailError.innerHTML = "Please enter your email address.";
        email.classList.add("invalid");
        email.setAttribute("aria-invalid", "true");
        return false;
    } else if (!email.validity.valid) { // Uses the browser's built-in email validation.
        emailError.innerHTML = "Please enter a valid email address.";
        email.classList.add("invalid");
        email.setAttribute("aria-invalid", "true");
        return false;
    } else {
        emailError.innerHTML = "";
        email.classList.remove("invalid");
        email.setAttribute("aria-invalid", "false");
        return true;
    }
}


/* Postal Code Validation */
function validatePostalCode() {
    const postalPattern = /^[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]$/; // Defines the basic Canadian postal code format with an optional space.

    if (postalCode.value.trim() === "") {
        postalError.innerHTML = "Please enter your postal code.";
        postalCode.classList.add("invalid");
        postalCode.setAttribute("aria-invalid", "true");
        return false;
    } else if (!postalCode.value.trim().match(postalPattern)) { // Checks whether the entered postal code matches the expected format.
        postalError.innerHTML = "Please enter a valid postal code.";
        postalCode.classList.add("invalid");
        postalCode.setAttribute("aria-invalid", "true");
        return false;
    } else {
        postalError.innerHTML = "";
        postalCode.classList.remove("invalid");
        postalCode.setAttribute("aria-invalid", "false");
        return true;
    }
}


/* Consent Checkbox Validation */
function validateConsent() {
    if (consent.checked === false) {
        consentError.innerHTML = "Please confirm your consent before submitting.";
        consent.classList.add("invalid");
        consent.setAttribute("aria-invalid", "true");
        return false;
    } else {
        consentError.innerHTML = "";
        consent.classList.remove("invalid");
        consent.setAttribute("aria-invalid", "false");
        return true;
    }
}


/* Real-Time Form Validation */
fullName.addEventListener("blur", validateName); // Validates the field when the user leaves it.
email.addEventListener("blur", validateEmail);
postalCode.addEventListener("blur", validatePostalCode);

fullName.addEventListener("input", function() {
    if (nameError.innerHTML !== "") { // Rechecks the field as the user corrects an existing error.
        validateName();
    }
});

email.addEventListener("input", function() {
    if (emailError.innerHTML !== "") {
        validateEmail();
    }
});

postalCode.addEventListener("input", function() {
    if (postalError.innerHTML !== "") {
        validatePostalCode();
    }
});

consent.addEventListener("change", validateConsent);


/* Update Petition Statistics */
function updatePetition() {
    const percentage = Math.round(
        (signatureCount / signatureTarget) * 100
    ); // Calculates the percentage of the signature goal and rounds it to a whole number.

    const remaining = signatureTarget - signatureCount;

    signatureCountText.innerHTML =
        signatureCount.toLocaleString("en-CA"); // Formats the signature count with thousands separators.

    petitionProgress.value = signatureCount; // Updates the progress bar to reflect the current signature count.

    progressPercentage.innerHTML =
        percentage + "% of our goal reached";

    remainingSignatures.innerHTML =
        remaining.toLocaleString("en-CA") + " to go";
}


/* Submit Petition Form */
signatureForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevents the default form submission and page reload.

    if (hasSigned === true) { // Prevents repeated submissions during the current page session.
        return;
    }

    const validName = validateName();
    const validEmail = validateEmail();
    const validPostal = validatePostalCode();
    const validConsent = validateConsent();

    if (!validName || !validEmail || !validPostal || !validConsent) { // Stops submission if any required field is invalid.

        if (!validName) {
            fullName.focus(); // Moves the keyboard focus to the first invalid field.
        } else if (!validEmail) {
            email.focus();
        } else if (!validPostal) {
            postalCode.focus();
        } else {
            consent.focus();
        }

        return;
    }

    signatureCount = signatureCount + 1; // Adds one signature to the simulated petition count.

    updatePetition();

    formMessage.innerHTML =
        "Thank you for your support! Your demo signature has been added on this page only.";

    signatureForm.reset(); // Clears the form after a successful submission.

    hasSigned = true;

    fullName.disabled = true;
    email.disabled = true;
    postalCode.disabled = true;
    consent.disabled = true;

    submitButton.disabled = true;
    submitButton.innerHTML = "Signature Submitted";
});


/* Initial Petition Display */
updatePetition();


/* Enable Form Submission */
signatureForm.noValidate = true; // Disables default browser validation to use custom error messages.
submitButton.disabled = false; // Enables the submit button after JavaScript has initialized.



document.getElementById("share-petition").addEventListener("click", async function () {
    const text = "Explore the At What Cost? student aid petition.";
    const value = location.protocol === "file:" ? text : location.href.split("#")[0];
    try {
        await navigator.clipboard.writeText(value);
        this.textContent = location.protocol === "file:" ? "Invitation copied" : "Link copied";
    } catch {
        window.prompt("Copy to share", value);
    }
});
