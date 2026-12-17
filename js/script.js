
// ======================================
// FITZONE - GYM MANAGEMENT SYSTEM
// DAY 3 - JAVASCRIPT
// ======================================


// ======================================
// 1. GET HTML ELEMENTS
// ======================================

const joinForm = document.getElementById("joinForm");


// Run registration code only on the Join page
if (joinForm) {

    const fullName = document.getElementById("fullName");
    const phone = document.getElementById("phone");
    const email = document.getElementById("email");
    const age = document.getElementById("age");
    const gender = document.getElementById("gender");
    const plan = document.getElementById("plan");
    const startDate = document.getElementById("startDate");
    const goal = document.getElementById("goal");
    const terms = document.getElementById("terms");

    const successMessage = document.getElementById("successMessage");
    const termsError = document.getElementById("termsError");


    // ======================================
    // 2. SET MINIMUM START DATE
    // ======================================

    const today = new Date();

    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    startDate.min = localDate;


    // ======================================
    // 3. GET MEMBERSHIP FROM URL
    // ======================================

    const urlParams = new URLSearchParams(window.location.search);

    const selectedPlan = urlParams.get("plan");

    if (
        selectedPlan &&
        ["Monthly", "Quarterly", "Yearly"].includes(selectedPlan)
    ) {
        plan.value = selectedPlan;
    }


    // ======================================
    // 4. ERROR MESSAGE FUNCTION
    // ======================================

    function showError(input, message) {

        const formGroup = input.closest(".form-group");

        const errorElement = formGroup.querySelector(".error-message");

        errorElement.textContent = message;

        input.classList.add("invalid");
        input.classList.remove("valid");

    }


    // ======================================
    // 5. SUCCESS VALIDATION FUNCTION
    // ======================================

    function showSuccess(input) {

        const formGroup = input.closest(".form-group");

        const errorElement = formGroup.querySelector(".error-message");

        errorElement.textContent = "";

        input.classList.remove("invalid");
        input.classList.add("valid");

    }


    // ======================================
    // 6. NAME VALIDATION
    // ======================================

    function validateName() {

        const nameValue = fullName.value.trim();

        const namePattern = /^[\p{L}][\p{L}\p{M}\s.'-]*$/u;

        if (nameValue === "") {

            showError(fullName, "Full name is required.");
            return false;

        }

        if (nameValue.length < 3) {

            showError(fullName, "Name must contain at least 3 characters.");
            return false;

        }

        if (!namePattern.test(nameValue)) {

            showError(fullName, "Please enter a valid name.");
            return false;

        }

        showSuccess(fullName);

        return true;

    }


    // ======================================
    // 7. PHONE VALIDATION
    // ======================================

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


    // ======================================
    // 8. EMAIL VALIDATION
    // ======================================

    function validateEmail() {

        const emailValue = email.value.trim();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (emailValue === "") {

            showError(email, "Email address is required.");
            return false;

        }

        if (!emailPattern.test(emailValue)) {

            showError(email, "Please enter a valid email address.");
            return false;

        }

        showSuccess(email);

        return true;

    }


    // ======================================
    // 9. AGE VALIDATION
    // ======================================

    function validateAge() {

        const ageValue = Number(age.value);

        if (age.value.trim() === "") {

            showError(age, "Age is required.");
            return false;

        }

        if (!Number.isInteger(ageValue) || ageValue < 16 || ageValue > 100) {

            showError(age, "Age must be between 16 and 100.");
            return false;

        }

        showSuccess(age);

        return true;

    }


    // ======================================
    // 10. GENDER VALIDATION
    // ======================================

    function validateGender() {

        if (gender.value === "") {

            showError(gender, "Please select your gender.");
            return false;

        }

        showSuccess(gender);

        return true;

    }


    // ======================================
    // 11. MEMBERSHIP PLAN VALIDATION
    // ======================================

    function validatePlan() {

        if (plan.value === "") {

            showError(plan, "Please select a membership plan.");
            return false;

        }

        showSuccess(plan);

        return true;

    }


    // ======================================
    // 12. START DATE VALIDATION
    // ======================================

    function validateStartDate() {

        const selectedDate = startDate.value;

        if (selectedDate === "") {

            showError(startDate, "Please select your start date.");
            return false;

        }

        if (selectedDate < localDate) {

            showError(startDate, "Start date cannot be in the past.");
            return false;

        }

        showSuccess(startDate);

        return true;

    }


    // ======================================
    // 13. TERMS VALIDATION
    // ======================================

    function validateTerms() {

        if (!terms.checked) {

            termsError.textContent =
                "Please accept the terms and conditions.";

            return false;

        }

        termsError.textContent = "";

        return true;

    }


    // ======================================
    // 14. FORM SUBMISSION
    // ======================================

    joinForm.addEventListener("submit", function (event) {

        // Stop the browser's default form submission
        event.preventDefault();


        // Hide previous success message
        successMessage.style.display = "none";


        // Validate all form fields
        const isNameValid = validateName();

        const isPhoneValid = validatePhone();

        const isEmailValid = validateEmail();

        const isAgeValid = validateAge();

        const isGenderValid = validateGender();

        const isPlanValid = validatePlan();

        const isDateValid = validateStartDate();

        const isTermsValid = validateTerms();


        // Check whether all validations passed
        const isFormValid =
            isNameValid &&
            isPhoneValid &&
            isEmailValid &&
            isAgeValid &&
            isGenderValid &&
            isPlanValid &&
            isDateValid &&
            isTermsValid;


        // Stop if any validation fails
        if (!isFormValid) {

            const firstInvalid = joinForm.querySelector(".invalid");

            if (firstInvalid) {
                firstInvalid.focus();
            }

            return;

        }


        // ======================================
        // 15. DISPLAY REGISTRATION SUCCESS
        // ======================================

        const customerName = fullName.value.trim();

        const selectedMembership = plan.value;

        successMessage.innerHTML = `
            <strong>
                <i class="fa-solid fa-circle-check"></i>
                Registration Enquiry Submitted Successfully!
            </strong>

            <br><br>

            Thank you, ${customerName}!

            <br>

            Selected Plan: ${selectedMembership}

            <br>

            Our gym team will contact you soon.
        `;

        successMessage.style.display = "block";


        // Scroll to success message
        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });


        // Reset the form
        joinForm.reset();


        // Remove validation styles
        joinForm.querySelectorAll(".valid, .invalid").forEach(function (element) {

            element.classList.remove("valid", "invalid");

        });

        // Clear error messages
        joinForm.querySelectorAll(".error-message").forEach(function (element) {

            element.textContent = "";

        });


        // Restore minimum date after reset
        startDate.min = localDate;

    });


    // ======================================
    // 16. CLEAR ERRORS WHEN USER TYPES
    // ======================================

    joinForm.querySelectorAll("input, select").forEach(function (input) {

        input.addEventListener("input", function () {

            const formGroup = input.closest(".form-group");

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

    });

}


// ======================================
// END OF FITZONE DAY 3 JAVASCRIPT
// ======================================




// =====================================
// MOBILE NAVIGATION
// =====================================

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
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        });
    });

    // Close menu with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    });
}


// =====================================
// DAY 3 - JOIN FORM VALIDATION
// =====================================

const joinForm = document.getElementById("joinForm");

if (joinForm) {
    const successMessage = document.getElementById("successMessage");

    const nameInput = document.getElementById("fullName");
    const phoneInput = document.getElementById("phone");
    const emailInput = document.getElementById("email");
    const ageInput = document.getElementById("age");
    const genderInput = document.getElementById("gender");
    const planInput = document.getElementById("plan");
    const startDateInput = document.getElementById("startDate");
    const termsInput = document.getElementById("terms");

    const today = new Date();
    const localDate =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    startDateInput.min = localDate;

    const selectedPlan = new URLSearchParams(window.location.search).get("plan");

    if (["Monthly", "Quarterly", "Yearly"].includes(selectedPlan)) {
        planInput.value = selectedPlan;
    }

    function showJoinError(input, message) {
        const group = input.closest(".form-group");
        const error = group.querySelector(".error-message");

        error.textContent = message;
        input.classList.add("invalid");
        input.classList.remove("valid");
    }

    function showJoinSuccess(input) {
        const group = input.closest(".form-group");
        const error = group.querySelector(".error-message");

        error.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
    }

    function validateJoinName() {
        const value = nameInput.value.trim();

        if (value.length < 3 || !/^[\p{L}][\p{L}\p{M}\s.'-]*$/u.test(value)) {
            showJoinError(nameInput, "Enter a valid name (at least 3 characters).");
            return false;
        }

        showJoinSuccess(nameInput);
        return true;
    }

    function validateJoinPhone() {
        const value = phoneInput.value.trim();

        if (!/^[6-9]\d{9}$/.test(value)) {
            showJoinError(phoneInput, "Enter a valid 10-digit Indian mobile number.");
            return false;
        }

        showJoinSuccess(phoneInput);
        return true;
    }

    function validateJoinEmail() {
        const value = emailInput.value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            showJoinError(emailInput, "Enter a valid email address.");
            return false;
        }

        showJoinSuccess(emailInput);
        return true;
    }

    function validateJoinAge() {
        const age = Number(ageInput.value);

        if (!Number.isInteger(age) || age < 16 || age > 100) {
            showJoinError(ageInput, "Age must be between 16 and 100.");
            return false;
        }

        showJoinSuccess(ageInput);
        return true;
    }

    function validateJoinSelect(input, message) {
        if (!input.value) {
            showJoinError(input, message);
            return false;
        }

        showJoinSuccess(input);
        return true;
    }

    function validateJoinDate() {
        if (!startDateInput.value || startDateInput.value < localDate) {
            showJoinError(startDateInput, "Select today or a future date.");
            return false;
        }

        showJoinSuccess(startDateInput);
        return true;
    }

    function validateJoinTerms() {
        const error = termsInput.closest(".form-group")
            .querySelector(".error-message");

        if (!termsInput.checked) {
            error.textContent = "Please accept the terms and conditions.";
            return false;
        }

        error.textContent = "";
        return true;
    }

    joinForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const isValid = [
            validateJoinName(),
            validateJoinPhone(),
            validateJoinEmail(),
            validateJoinAge(),
            validateJoinSelect(genderInput, "Please select your gender."),
            validateJoinSelect(planInput, "Please select a membership plan."),
            validateJoinDate(),
            validateJoinTerms()
        ].every(Boolean);

        if (!isValid) {
            return;
        }

        successMessage.style.display = "block";
        successMessage.textContent =
            "Thank you, " + nameInput.value.trim() +
            "! Your " + planInput.value +
            " membership registration was successful (demo only).";

        joinForm.reset();

        joinForm.querySelectorAll(".valid").forEach(function (input) {
            input.classList.remove("valid");
        });

        termsInput.checked = false;
        startDateInput.min = localDate;

        successMessage.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });

    joinForm.addEventListener("input", function () {
        successMessage.style.display = "none";
    });

    joinForm.addEventListener("change", function () {
        successMessage.style.display = "none";
    });
}


// =====================================
// DAY 4 - CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    const contactName = document.getElementById("contactName");
    const contactEmail = document.getElementById("contactEmail");
    const contactPhone = document.getElementById("contactPhone");
    const contactSubject = document.getElementById("contactSubject");
    const contactMessage = document.getElementById("contactMessage");
    const contactSuccess = document.getElementById("contactSuccess");

    function showContactError(input, message) {
        const group = input.closest(".form-group");
        const error = group.querySelector(".error-message");

        error.textContent = message;
        input.classList.add("invalid");
        input.classList.remove("valid");
    }

    function showContactSuccess(input) {
        const group = input.closest(".form-group");
        const error = group.querySelector(".error-message");

        error.textContent = "";
        input.classList.remove("invalid");
        input.classList.add("valid");
    }

    function validateContactName() {
        const value = contactName.value.trim();

        if (value.length < 3 ||
            !/^[\p{L}][\p{L}\p{M}\s.'-]*$/u.test(value)) {
            showContactError(contactName, "Enter a valid name (at least 3 characters).");
            return false;
        }

        showContactSuccess(contactName);
        return true;
    }

    function validateContactEmail() {
        const value = contactEmail.value.trim();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
            showContactError(contactEmail, "Enter a valid email address.");
            return false;
        }

        showContactSuccess(contactEmail);
        return true;
    }

    function validateContactPhone() {
        const value = contactPhone.value.trim();

        if (!/^[6-9]\d{9}$/.test(value)) {
            showContactError(contactPhone, "Enter a valid 10-digit mobile number.");
            return false;
        }

        showContactSuccess(contactPhone);
        return true;
    }

    function validateContactSubject() {
        if (!contactSubject.value) {
            showContactError(contactSubject, "Please select a subject.");
            return false;
        }

        showContactSuccess(contactSubject);
        return true;
    }

    function validateContactMessage() {
        const value = contactMessage.value.trim();

        if (value.length < 10) {
            showContactError(contactMessage, "Message must contain at least 10 characters.");
            return false;
        }

        if (value.length > 1000) {
            showContactError(contactMessage, "Message cannot exceed 1000 characters.");
            return false;
        }

        showContactSuccess(contactMessage);
        return true;
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const isValid = [
            validateContactName(),
            validateContactEmail(),
            validateContactPhone(),
            validateContactSubject(),
            validateContactMessage()
        ].every(Boolean);

        if (!isValid) {
            return;
        }

        contactSuccess.style.display = "block";
        contactSuccess.textContent =
            "Thank you, " + contactName.value.trim() +
            "! Your message has been submitted successfully (demo only).";

        contactForm.reset();

        contactForm.querySelectorAll(".valid").forEach(function (input) {
            input.classList.remove("valid");
        });

        contactSuccess.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
        });
    });

    contactForm.addEventListener("input", function () {
        contactSuccess.style.display = "none";
    });

    contactForm.addEventListener("change", function () {
        contactSuccess.style.display = "none";
    });
}
