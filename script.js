
// =====================================
// 1. DARK MODE
// =====================================

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load previously selected theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeIcon.textContent = "☀️";
    themeToggle.setAttribute("aria-label", "Switch to light mode");
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const darkModeEnabled =
        document.body.classList.contains("dark-mode");

    if (darkModeEnabled) {
        themeIcon.textContent = "☀️";
        themeToggle.setAttribute("aria-label", "Switch to light mode");
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.textContent = "🌙";
        themeToggle.setAttribute("aria-label", "Switch to dark mode");
        localStorage.setItem("theme", "light");
    }

});


// =====================================
// 2. MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", function () {

    navigation.classList.toggle("open");

    const menuIsOpen = navigation.classList.contains("open");

    menuToggle.textContent = menuIsOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", menuIsOpen);

    menuToggle.setAttribute(
        "aria-label",
        menuIsOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close navigation after selecting a section
const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("open");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


// =====================================
// 3. PROJECT FILTERING
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjects = document.getElementById("noProjects");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Identify the selected category
        const selectedFilter = button.dataset.filter;

        // Update the active filter button
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Show or hide projects based on category
        let visibleProjects = 0;

        projectCards.forEach(function (card) {

            const projectCategory = card.dataset.category;

            const shouldShow =
                selectedFilter === "all" ||
                selectedFilter === projectCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProjects++;
            }

        });

        // Display message if no projects match
        noProjects.hidden = visibleProjects !== 0;

    });

});


// =====================================
// 4. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const messageError = document.getElementById("messageError");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (event) {

    // Prevent the default form submission
    event.preventDefault();

    // Reset previous error messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    formStatus.textContent = "";

    let isValid = true;

    // Validate name
    if (nameInput.value.trim().length < 2) {

        nameError.textContent =
            "Please enter a valid name.";

        isValid = false;

    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {

        emailError.textContent =
            "Please enter a valid email address.";

        isValid = false;

    }

    // Validate message
    if (messageInput.value.trim().length < 10) {

        messageError.textContent =
            "Your message must contain at least 10 characters.";

        isValid = false;

    }

    // Stop if any validation fails
    if (!isValid) {

        formStatus.textContent =
            "Please correct the errors above.";

        return;

    }

    // Replace this with your actual email address
    const recipientEmail = "YOUR_EMAIL@example.com";

    if (recipientEmail === "YOUR_EMAIL@example.com") {

        formStatus.textContent =
            "Your information is valid. Replace the placeholder email in script.js to enable message preparation.";

        return;

    }

    // Create an email using the submitted information
    const subject = encodeURIComponent(
        "Portfolio Website Contact"
    );

    const body = encodeURIComponent(
        "Name: " + nameInput.value.trim() + "\n" +
        "Email: " + emailInput.value.trim() + "\n\n" +
        "Message:\n" + messageInput.value.trim()
    );

    const mailtoLink =
        "mailto:" + recipientEmail +
        "?subject=" + subject +
        "&body=" + body;

    // Open the visitor's default email application
    window.location.href = mailtoLink;

    formStatus.textContent =
        "Your email application should open with your message prepared. Please send it there.";

});


// =====================================
// 5. BACK TO TOP BUTTON
// =====================================

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

});

backToTop.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// =====================================
// 6. AUTOMATIC FOOTER YEAR
// =====================================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();
