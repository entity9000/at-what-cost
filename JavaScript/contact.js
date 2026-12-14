// Validate the demonstration form locally and show each error beside its field.
const contactForm = document.getElementById("contact_form");
const contactName = document.getElementById("contact_name");
const contactEmail = document.getElementById("contact_email");
const contactMessage = document.getElementById("contact_message");
const contactConsent = document.getElementById("contact_consent");
const contactSuccess = document.getElementById("form_success");

function showFieldError(field, message) {
    document.getElementById(field.id + "_error").textContent = message;
    field.setAttribute("aria-invalid", String(Boolean(message)));
}

contactForm.noValidate = true;
contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    showFieldError(contactName, contactName.value.trim() ? "" : "Please enter your name.");
    const validEmail = contactEmail.value.trim() && !contactEmail.validity.typeMismatch;
    showFieldError(contactEmail, validEmail ? "" : "Please enter a valid email address.");
    showFieldError(contactMessage, contactMessage.value.trim().length >= 20 ? "" : "Please write at least 20 characters.");
    showFieldError(contactConsent, contactConsent.checked ? "" : "Please confirm that you understand this is a demonstration.");

    const firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
    if (firstInvalid) {
        contactSuccess.textContent = "";
        contactSuccess.style.display = "none";
        firstInvalid.focus();
        return;
    }

    contactForm.reset();
    contactSuccess.textContent = "Demo complete. Your message was validated locally and has not been sent.";
    contactSuccess.style.display = "block";
});
