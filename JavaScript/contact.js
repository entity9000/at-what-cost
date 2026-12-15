/* contact.js — AT WHAT COST? / Contact page
  Validates the contact form: name, email, message and the consent
  checkbox. Wrong fields show a message in their own slot; the success
  box appears only when every check passes. */

var form = document.getElementById("contact_form");

var full_name = document.getElementById("contact_name");
var email = document.getElementById("contact_email");
var message = document.getElementById("contact_message");
var consent = document.getElementById("contact_consent");

var error_name = document.getElementById("contact_name_error");
var error_email = document.getElementById("contact_email_error");
var error_message = document.getElementById("contact_message_error");
var error_consent = document.getElementById("contact_consent_error");
var form_feedback = document.getElementById("form_feedback");
var form_success = document.getElementById("form_success");

/* The form exists only on contact.html, so the listener is attached inside this if below. */
if(form){
   form.addEventListener("submit",function(e){
       e.preventDefault(); //Stops the browser from submitting, which on a page with no server means reloading and losing what was typed.
       
       var ok = true;
       var firstInvalid = null;

       // Clear previous feedback
       form_feedback.textContent = "";
       form_success.textContent = "";

       // Validate name
       if (full_name.value.trim() === ""){
           error_name.textContent = "Please enter your name";
           full_name.setAttribute("aria-invalid", "true");
           ok = false;
           firstInvalid = full_name;
        } else {
            error_name.textContent = "";
            full_name.setAttribute("aria-invalid", "false");
        }

        // Validate email
        if (email.value.trim() === "" || !email.validity.valid){
            error_email.textContent = "Please enter a valid email address";
            email.setAttribute("aria-invalid", "true");
            ok = false;
            if (firstInvalid === null){
                firstInvalid = email;
            }
        } else {
            error_email.textContent = "";
            email.setAttribute("aria-invalid", "false");
        }

        // Validate message
        if (message.value.trim().length < 20){
            error_message.textContent = "Please write at least 20 characters";
            message.setAttribute("aria-invalid", "true");
            ok = false;
            if (firstInvalid === null){
                firstInvalid = message;
            }
        } else {
            error_message.textContent = "";
            message.setAttribute("aria-invalid", "false");
        }

        // Validate consent
        if (!consent.checked) {
            error_consent.textContent = "Please confirm that you understand this is a demonstration.";
            consent.setAttribute("aria-invalid", "true");
            ok = false;
            if (firstInvalid === null) {
                firstInvalid = consent;
            }
        } else {
            error_consent.textContent = "";
            consent.setAttribute("aria-invalid", "false");
        }
         
        // Successful validation
        if (ok === true){
            form.reset();
            full_name.removeAttribute("aria-invalid");
            email.removeAttribute("aria-invalid");
            message.removeAttribute("aria-invalid");
            consent.removeAttribute("aria-invalid");

            form_success.textContent = "Demo complete. Your message was validated locally and has not been sent.";
        } else {
            // Announce validation failure
            form_feedback.textContent = "Please review the fields marked with an error.";
            // Move focus to the first invalid field
            if (firstInvalid !== null) {
                firstInvalid.focus();
            }
        }
    });

}
