/* Featured Story Modal */

const storyModal = document.getElementById("story-modal");
const openStory = document.getElementById("open-story");
const closeStory = document.getElementById("close-story");
const closeStoryBottom = document.getElementById("close-story-bottom");

openStory.addEventListener("click", function () {
    storyModal.showModal(); // Opens the featured story as a modal dialog.
});

closeStory.addEventListener("click", function () {
    storyModal.close(); // Closes the modal using the top close button.
});

closeStoryBottom.addEventListener("click", function () {
    storyModal.close(); // Allows users to close the modal from the bottom of the story.
});


/* Select Form Elements */

const storyForm = document.getElementById("story-form");

const shareName = document.getElementById("share-name");
const anonymous = document.getElementById("anonymous");

const nameField = document.getElementById("name-field");
const studentName = document.getElementById("student-name");

const storyTitle = document.getElementById("story-title");
const storyCategory = document.getElementById("story-category");
const storyExperience = document.getElementById("story-experience");
const storyConsent = document.getElementById("story-consent");

const submitButton = document.getElementById("submit-story");
const formMessage = document.getElementById("form-message");


/* Select Error Messages */

const nameError = document.getElementById("name-error");
const titleError = document.getElementById("title-error");
const categoryError = document.getElementById("category-error");
const experienceError = document.getElementById("experience-error");
const consentError = document.getElementById("consent-error");


/* Name Preference */

function updateNameField() {

    if (shareName.checked === true) { // Checks whether the user has selected the option to share their name.

        nameField.hidden = false; // Displays the name input field.
        studentName.required = true; // Makes the name field required when it is visible.

    } else {

        nameField.hidden = true; 
        studentName.required = false; // Removes the name requirement for anonymous submission.
        studentName.value = ""; // Clears any previously entered name.

        nameError.innerHTML = ""; // Clears the previous name error message.

        studentName.classList.remove("invalid"); // Removes the visual error styling from the name field.

        studentName.setAttribute("aria-invalid", "false"); // Resets the accessibility error state.

    }

}

shareName.addEventListener("change", updateNameField); // Updates the name field when the name preference changes.

anonymous.addEventListener("change", updateNameField);


/* Name Validation */

function validateName() {

    if (shareName.checked === true &&
        studentName.value.trim() === "") { // Requires a non-empty name only when the user chooses to share their name.

        nameError.innerHTML = "Please enter your full name.";

        studentName.classList.add("invalid"); // Applies the error styling defined in CSS.

        studentName.setAttribute("aria-invalid", "true"); // Helps assistive technologies identify an invalid field.

        return false; // Indicates that the name validation has failed.

    } else {

        nameError.innerHTML = "";

        studentName.classList.remove("invalid");

        studentName.setAttribute("aria-invalid", "false");

        return true; // Indicates that the name validation has passed.

    }

}


/* Story Title Validation */

function validateTitle() {
    if (storyTitle.value.trim() === "") { // Uses trim() to prevent empty titles or titles containing only spaces.
        titleError.innerHTML = "Please enter a story title.";
        storyTitle.classList.add("invalid");
        storyTitle.setAttribute("aria-invalid", "true");
        return false;
    } else {
        titleError.innerHTML = "";
        storyTitle.classList.remove("invalid");
        storyTitle.setAttribute("aria-invalid", "false");
        return true;
    }
}

/* Topic Category Validation */

function validateCategory() {

    if (storyCategory.value === "") { // Checks whether the user has selected a category instead of the default option.

        categoryError.innerHTML = "Please select a category.";

        storyCategory.classList.add("invalid");

        storyCategory.setAttribute("aria-invalid", "true");

        return false;

    } else {

        categoryError.innerHTML = "";

        storyCategory.classList.remove("invalid");

        storyCategory.setAttribute("aria-invalid", "false");

        return true;

    }

}


/* Story Experience Validation */

function validateExperience() {

    if (storyExperience.value.trim() === "") { // Ensures that the user has entered a story experience.

        experienceError.innerHTML = "Please share your experience.";

        storyExperience.classList.add("invalid");

        storyExperience.setAttribute("aria-invalid", "true");

        return false;

    } else {

        experienceError.innerHTML = "";

        storyExperience.classList.remove("invalid");

        storyExperience.setAttribute("aria-invalid", "false");

        return true;

    }

}


/* Consent Validation */

function validateConsent() {

    if (storyConsent.checked === false) { // Requires the user to confirm their consent before submitting.

        consentError.innerHTML =
            "Please confirm your consent before submitting.";

        storyConsent.classList.add("invalid");

        storyConsent.setAttribute("aria-invalid", "true");

        return false;

    } else {

        consentError.innerHTML = "";

        storyConsent.classList.remove("invalid");

        storyConsent.setAttribute("aria-invalid", "false");

        return true;

    }

}


/* Real-Time Form Validation */

studentName.addEventListener("blur", validateName); // Validates the input field when the user leaves it.

storyTitle.addEventListener("blur", validateTitle);

storyExperience.addEventListener("blur", validateExperience);


studentName.addEventListener("input", function () {

    if (nameError.innerHTML !== "") { // Rechecks the field during typing only if an error is already displayed.

        validateName();

    }

});


storyTitle.addEventListener("input", function () {

    if (titleError.innerHTML !== "") {

        validateTitle();

    }

});


storyExperience.addEventListener("input", function () {

    if (experienceError.innerHTML !== "") {

        validateExperience();

    }

});


storyCategory.addEventListener("change", validateCategory); // Revalidates the category when the selected option changes.

storyConsent.addEventListener("change", validateConsent); // Revalidates consent when the checkbox state changes.


/* Clear Previous Submission Message */

storyForm.addEventListener("input", function () {

    formMessage.innerHTML = ""; // Clears the previous submission message when the user starts editing the form again.

});


/* Submit Story Form */

storyForm.addEventListener("submit", function (event) {

    event.preventDefault(); // Prevents the default form submission and page reload.

    const validName = validateName(); // Runs the validation functions and stores their true or false results.
    const validTitle = validateTitle();
    const validCategory = validateCategory();
    const validExperience = validateExperience();
    const validConsent = validateConsent();


    if (!validName ||
        !validTitle ||
        !validCategory ||
        !validExperience ||
        !validConsent) { // Uses the OR operator to check whether any validation has failed.

        formMessage.innerHTML = ""; // Removes any previous success message if the current submission is invalid.

        if (!validName) {

            studentName.focus(); // Moves the keyboard focus to the first invalid field.

        } else if (!validTitle) {

            storyTitle.focus();

        } else if (!validCategory) {

            storyCategory.focus();

        } else if (!validExperience) {

            storyExperience.focus();

        } else {

            storyConsent.focus();

        }

        return; // Stops the submission process until all validation requirements are met.

    }


    formMessage.innerHTML =
        "Thank you for sharing your story! Your form is complete. No information has been sent or published."; // Displays a confirmation message for the prototype submission.

    storyForm.reset(); // Restores the form fields to their initial values.

    updateNameField(); // Updates the visibility and required state of the name field after the form resets.

});


/* Initial Form Settings */

updateNameField(); // Sets the correct name field state when the page first loads.

storyForm.noValidate = true; // Disables default browser validation messages so custom validation can be used.

submitButton.disabled = false; // Enables the submit button after JavaScript has initialized.
function revealFeaturedStory() {
    if (location.hash === "#story-modal" && !storyModal.open) storyModal.showModal();
}
window.addEventListener("hashchange", revealFeaturedStory);
revealFeaturedStory();
