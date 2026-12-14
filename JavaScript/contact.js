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
var form_success = document.getElementById("form_success");

/* The form exists only on contact.html, so the listener is attached inside this if below. */
if(form){
   form.addEventListener("submit",function(e){
       e.preventDefault(); //Stops the browser from submitting, which on a page with no server means reloading and losing what was typed.

       //Email format: "regex value" e.g"george.john@xyz.org"
       var email_check = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

       //Starts true; any failed check turns it false.
       var ok = true;

       /*One if/else per field. Wrong: write the message and mark the form as failed. Right: empty the message slot, so old errors do not pile up when the visitor corrects something and submits again.*/


       //validating full name
       if (full_name.value === "") { //Wrong
           error_name.innerHTML = "Please enter your name";
           ok = false;
       } else { //Right
           error_name.innerHTML = "";
       }

       //validating email
       if(!email.value.match(email_check)){
           error_email.innerHTML = "Please enter a valid email address";
           ok = false;
       } else {
       error_email.innerHTML = "";
       }

       // Validating message: not only must it not be empty, it needs at least 20 characters.
       if (message.value.length < 20) {
           // .length counts how many characters the visitor typed. Fewer than 20 fails the check.
           error_message.innerHTML = "Please write at least 20 characters";
          ok = false;
       } else {
           // Long enough: clear the old error so the slot stays empty until something goes wrong again.
           error_message.innerHTML = "";
       }

       // Validating consent: the checkbox must be ticked before we store and reply to the message.
       if (!consent.checked) {
           error_consent.innerHTML = "Please confirm that you understand this is a demonstration.";
           ok = false;
       } else {
           error_consent.innerHTML = "";
       }

       // Green box only when nothing failed. reset() clears the fields so the form is ready for a second enquiry.
        if (ok === true) {
           form.reset();
           form_success.innerHTML = "Demo complete. Your message was validated locally and has not been sent.";
           form_success.style.display = "block";
       } else {
           form_success.innerHTML = "";
           form_success.style.display = "none";
       }

   });
}
