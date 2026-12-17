
// ======================================
// FITZONE - GYM MANAGEMENT SYSTEM
// UPDATED JAVASCRIPT - DAY 3 + DAY 4
// ======================================


// ======================================
// 1. MOBILE NAVIGATION
// ======================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("active");

        const isOpen = navMenu.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

    });


    // Close menu after clicking a navigation link

    navMenu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    // Close menu using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            navMenu.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        }

    });

}



// ======================================
// 2. DAY 3 - JOIN FORM VALIDATION
// ======================================

const joinForm = document.getElementById("joinForm");

if (joinForm) {

    // Get form elements

    const fullName = document.getElementById("fullName");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const age = document.getElementById("age");
    const gender = document.getElementById("gender");
    const plan = document.getElementById("plan");
    const startDate = document.getElementById("startDate");
    const goal = document.getElementById("goal");
    const terms = document.getElementById("terms");

    const successMessage =
        document.getElementById("successMessage");

    const termsError =
        document.getElementById("termsError");


    // Set minimum start date

    const today = new Date();

    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    startDate.min = localDate;


    // Get membership plan from URL

    const urlParams =
        new URLSearchParams(window.location.search);

    const selectedPlan = urlParams.get("plan");

    if (
        selectedPlan &&
        ["Monthly", "Quarterly", "Yearly"].includes(selectedPlan)
    ) {
        plan.value = selectedPlan;
    }


    // Error message function

    function showError(input, message) {

        const formGroup = input.closest(".form-group");

        const errorElement =
            formGroup.querySelector(".error-message");

        errorElement.textContent = message;

        input.classList.add("invalid");
        input.classList.remove("valid");

    }


    // Success validation function

    function showSuccess(input) {

        const formGroup = input.closest(".form-group");

        const errorElement =
            formGroup.querySelector(".error-message");

        errorElement.textContent = "";

        input.classList.remove("invalid");
        input.classList.add("valid");

    }


    // Name validation

    function validateName() {

        const nameValue = fullName.value.trim();

        const namePattern =
            /^[\p{L}][\p{L}\p{M}\s.'-]*$/u;

        if (nameValue === "") {

            showError(fullName, "Full name is required.");
            return false;

        }

        if (nameValue.length < 3) {

            showError(
                fullName,
                "Name must contain at least 3 characters."
            );

            return false;

        }

        if (!namePattern.test(nameValue)) {

            showError(fullName, "Please enter a valid name.");
            return false;

        }

        showSuccess(fullName);

        return true;

    }


    // Phone validation

    function validatePhone() {

        const phoneValue = phone.value.trim();

        const phonePattern = /^[6-9]\d{9}$/;

        if (phoneValue === "") {

            showError(phone, "Phone number is required.");
            return false;

        }

        if (!phonePattern.test(phoneValue)) {

            showError(
                phone,
                "Enter a valid 10-digit Indian mobile number."
            );

            return false;

        }

        showSuccess(phone);

        return true;

    }


    // Email validation

    function validateEmail() {

        const emailValue = email.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (emailValue === "") {

            showError(email, "Email address is required.");
            return false;

        }

        if (!emailPattern.test(emailValue)) {

            showError(
                email,
                "Please enter a valid email address."
            );

            return false;

        }

        showSuccess(email);

        return true;

    }


    // Age validation

    function validateAge() {

        const ageValue = Number(age.value);

        if (age.value.trim() === "") {

            showError(age, "Age is required.");
            return false;

        }

        if (
            !Number.isInteger(ageValue) ||
            ageValue < 16 ||
            ageValue > 100
        ) {

            showError(
                age,
                "Age must be between 16 and 100."
            );

            return false;

        }

        showSuccess(age);

        return true;

    }


    // Gender validation

    function validateGender() {

        if (gender.value === "") {

            showError(gender, "Please select your gender.");
            return false;

        }

        showSuccess(gender);

        return true;

    }


    // Membership plan validation

    function validatePlan() {

        if (plan.value === "") {

            showError(
                plan,
                "Please select a membership plan."
            );

            return false;

        }

        showSuccess(plan);

        return true;

    }


    // Start date validation

    function validateStartDate() {

        const selectedDate = startDate.value;

        if (selectedDate === "") {

            showError(
                startDate,
                "Please select your start date."
            );

            return false;

        }

        if (selectedDate < localDate) {

            showError(
                startDate,
                "Start date cannot be in the past."
            );

            return false;

        }

        showSuccess(startDate);

        return true;

    }


    // Terms validation

    function validateTerms() {

        if (!terms.checked) {

            termsError.textContent =
                "Please accept the terms and conditions.";

            return false;

        }

        termsError.textContent = "";

        return true;

    }


    // Join form submission

    joinForm.addEventListener("submit", function (event) {

        event.preventDefault();

        successMessage.style.display = "none";


        // Validate all fields

        const isNameValid = validateName();

        const isPhoneValid = validatePhone();

        const isEmailValid = validateEmail();

        const isAgeValid = validateAge();

        const isGenderValid = validateGender();

        const isPlanValid = validatePlan();

        const isDateValid = validateStartDate();

        const isTermsValid = validateTerms();


        // Check all validations

        const isFormValid =
            isNameValid &&
            isPhoneValid &&
            isEmailValid &&
            isAgeValid &&
            isGenderValid &&
            isPlanValid &&
            isDateValid &&
            isTermsValid;


        if (!isFormValid) {

            const firstInvalid =
                joinForm.querySelector(".invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }


        // Display success message

        const customerName = fullName.value.trim();

        const selectedMembership = plan.value;

        successMessage.textContent =
            "Registration Enquiry Submitted Successfully! " +
            "Thank you, " + customerName + "! " +
            "Selected Plan: " + selectedMembership + ". " +
            "Our gym team will contact you soon.";

        successMessage.style.display = "block";


        // Scroll to success message

        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        // Reset form

        joinForm.reset();


        // Remove validation styles

        joinForm.querySelectorAll(
            ".valid, .invalid"
        ).forEach(function (element) {

            element.classList.remove("valid", "invalid");

        });


        // Clear error messages

        joinForm.querySelectorAll(
            ".error-message"
        ).forEach(function (element) {

            element.textContent = "";

        });

        termsError.textContent = "";

        // Restore minimum date

        startDate.min = localDate;

    });


    // Clear errors when user types or changes values

    joinForm.querySelectorAll("input, select").forEach(
        function (input) {

            input.addEventListener("input", function () {

                const formGroup =
                    input.closest(".form-group");

                if (formGroup) {

                    const errorElement =
                        formGroup.querySelector(".error-message");

                    if (errorElement) {
                        errorElement.textContent = "";
                    }

                    input.classList.remove("invalid", "valid");

                }

                if (input === terms) {
                    termsError.textContent = "";
                }

                successMessage.style.display = "none";

            });


            input.addEventListener("change", function () {

                if (input === terms) {
                    termsError.textContent = "";
                }

                successMessage.style.display = "none";

            });

        }
    );

}



// ======================================
// 3. DAY 4 - CONTACT FORM VALIDATION
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    // Get contact form elements

    const contactName =
        document.getElementById("contactName");

    const contactEmail =
        document.getElementById("contactEmail");

    const contactPhone =
        document.getElementById("contactPhone");

    const contactSubject =
        document.getElementById("contactSubject");

    const contactMessage =
        document.getElementById("contactMessage");

    const contactSuccess =
        document.getElementById("contactSuccess");


    // Contact error message

    function showContactError(input, message) {

        const formGroup = input.closest(".form-group");

        const errorElement =
            formGroup.querySelector(".error-message");

        errorElement.textContent = message;

        input.classList.add("invalid");
        input.classList.remove("valid");

    }


    // Contact success validation

    function showContactSuccess(input) {

        const formGroup = input.closest(".form-group");

        const errorElement =
            formGroup.querySelector(".error-message");

        errorElement.textContent = "";

        input.classList.remove("invalid");
        input.classList.add("valid");

    }


    // Contact name validation

    function validateContactName() {

        const value = contactName.value.trim();

        const namePattern =
            /^[\p{L}][\p{L}\p{M}\s.'-]*$/u;

        if (value === "") {

            showContactError(
                contactName,
                "Full name is required."
            );

            return false;

        }

        if (
            value.length < 3 ||
            !namePattern.test(value)
        ) {

            showContactError(
                contactName,
                "Enter a valid name with at least 3 characters."
            );

            return false;

        }

        showContactSuccess(contactName);

        return true;

    }


    // Contact email validation

    function validateContactEmail() {

        const value = contactEmail.value.trim();

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!emailPattern.test(value)) {

            showContactError(
                contactEmail,
                "Enter a valid email address."
            );

            return false;

        }

        showContactSuccess(contactEmail);

        return true;

    }


    // Contact phone validation

    function validateContactPhone() {

        const value = contactPhone.value.trim();

        const phonePattern = /^[6-9]\d{9}$/;

        if (!phonePattern.test(value)) {

            showContactError(
                contactPhone,
                "Enter a valid 10-digit Indian mobile number."
            );

            return false;

        }

        showContactSuccess(contactPhone);

        return true;

    }


    // Contact subject validation

    function validateContactSubject() {

        if (contactSubject.value === "") {

            showContactError(
                contactSubject,
                "Please select a subject."
            );

            return false;

        }

        showContactSuccess(contactSubject);

        return true;

    }


    // Contact message validation

    function validateContactMessage() {

        const value = contactMessage.value.trim();

        if (value === "") {

            showContactError(
                contactMessage,
                "Message is required."
            );

            return false;

        }

        if (value.length < 10) {

            showContactError(
                contactMessage,
                "Message must contain at least 10 characters."
            );

            return false;

        }

        if (value.length > 1000) {

            showContactError(
                contactMessage,
                "Message cannot exceed 1000 characters."
            );

            return false;

        }

        showContactSuccess(contactMessage);

        return true;

    }


    // Contact form submission

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        contactSuccess.style.display = "none";


        // Validate all contact fields

        const isNameValid = validateContactName();

        const isEmailValid = validateContactEmail();

        const isPhoneValid = validateContactPhone();

        const isSubjectValid = validateContactSubject();

        const isMessageValid = validateContactMessage();


        // Check all validations

        const isFormValid =
            isNameValid &&
            isEmailValid &&
            isPhoneValid &&
            isSubjectValid &&
            isMessageValid;


        if (!isFormValid) {

            const firstInvalid =
                contactForm.querySelector(".invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }


        // Display success message

        const customerName = contactName.value.trim();

        contactSuccess.textContent =
            "Thank you, " + customerName +
            "! Your message has been submitted successfully. " +
            "Our team will contact you soon. (Demo only)";

        contactSuccess.style.display = "block";


        // Scroll to success message

        contactSuccess.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        // Reset form

        contactForm.reset();


        // Remove validation styles

        contactForm.querySelectorAll(
            ".valid, .invalid"
        ).forEach(function (element) {

            element.classList.remove("valid", "invalid");

        });

    });


    // Clear errors when user types

    contactForm.querySelectorAll(
        "input, select, textarea"
    ).forEach(function (input) {

        input.addEventListener("input", function () {

            const formGroup =
                input.closest(".form-group");

            if (formGroup) {

                const errorElement =
                    formGroup.querySelector(".error-message");

                if (errorElement) {
                    errorElement.textContent = "";
                }

            }

            input.classList.remove("invalid", "valid");

            contactSuccess.style.display = "none";

        });


        input.addEventListener("change", function () {

            const formGroup =
                input.closest(".form-group");

            if (formGroup) {

                const errorElement =
                    formGroup.querySelector(".error-message");

                if (errorElement) {
                    errorElement.textContent = "";
                }

            }

            input.classList.remove("invalid", "valid");

            contactSuccess.style.display = "none";

        });

    });

}


// ======================================
// END OF FITZONE UPDATED JAVASCRIPT
// ======================================
