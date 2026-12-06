/* Part 6A: External JavaScript demonstrating const and let */
const projectsData = [
    {
        id: 1,
        title: "Accessible Community Pool Portal",
        tech: "HTML5 • CSS3 • JavaScript • WCAG",
        description: "Multi-section community aquatic center website featuring closed-captioned video media, responsive schedules, and automatic dark mode.",
        image: "images/project1.jpg",
        alt: "Screenshot of the BlueWave Community Pool accessible webpage interface."
    },
    {
        id: 2,
        title: "DTR Destination Booking Interface",
        tech: "React.ts • TypeScript • PHP • SQL",
        description: "Responsive web and mobile booking portal built with reusable React components and SQL-backed itinerary queries.",
        image: "images/project2.jpg",
        alt: "Screenshot of a responsive travel and destination web interface."
    },
    {
        id: 3,
        title: "Very First Personal Page Project",
        tech: "JavaScript • HTML • CSS",
        description: "Interactive website made for this class, featuring a responsive layout, accessible navigation, and a modern design.",
        image: "images/project3.jpg",
        alt: "Screenshot of an interactive browser-based audio pattern sequencer."
    }
];

let isJsonVisible = false;

/* Part 6B & 6G: Reusable Function with Parameter to Render Project Cards */
function renderProjects(projectList) {
    const gridContainer = document.getElementById("projects-grid");
    gridContainer.innerHTML = "";

    projectList.forEach(function (project) {
        const card = document.createElement("article");
        card.className = "project-card";

        // Part 8B: Lazy-loading below-the-fold JPG images
        card.innerHTML = `
            <img src="${project.image}" alt="${project.alt}" width="600" height="375" loading="lazy">
            <div class="project-body">
                <span class="tech-badge">${project.tech}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        `;
        gridContainer.appendChild(card);
    });
}

/* Part 6B & 6H: Reusable Function Demonstrating JSON.stringify() and JSON.parse() */
function getFormattedProjectJson(dataArray) {
    const serialized = JSON.stringify(dataArray);
    const parsedBack = JSON.parse(serialized);
    return JSON.stringify(parsedBack, null, 2);
}

/* Part 2C, 3C & 6C: Accessible Mobile Dropdown Navigation */
const menuToggleBtn = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

function setMenuState(open) {
    menuToggleBtn.setAttribute("aria-expanded", String(open));
    primaryNav.classList.toggle("is-open", open);
}

menuToggleBtn.addEventListener("click", function () {
    const currentlyOpen = menuToggleBtn.getAttribute("aria-expanded") === "true";
    setMenuState(!currentlyOpen);
});

// Close mobile dropdown when selecting a navigation link
primaryNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenuState(false);
    });
});

// Close mobile dropdown with Escape key for keyboard accessibility
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuToggleBtn.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        menuToggleBtn.focus();
    }
});

/* Part 6E: Functioning Dark/Light Theme Toggle */
const themeToggleBtn = document.getElementById("theme-toggle");

themeToggleBtn.addEventListener("click", function () {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggleBtn.textContent = isLight ? "Dark Mode" : "Light Mode";
});

/* Part 6H: Toggle JSON Data Viewer */
const toggleJsonBtn = document.getElementById("toggle-json-btn");
const jsonViewer = document.getElementById("json-viewer");

toggleJsonBtn.addEventListener("click", function () {
    isJsonVisible = !isJsonVisible;
    jsonViewer.hidden = !isJsonVisible;
    if (isJsonVisible) {
        jsonViewer.textContent = getFormattedProjectJson(projectsData);
        toggleJsonBtn.textContent = "Hide Project JSON";
    } else {
        toggleJsonBtn.textContent = "Inspect Project JSON";
    }
});

/* Part 6F: Client-Side Contact Form Validation & DOM Feedback */
const contactForm = document.getElementById("contact-form");
const feedbackBanner = document.getElementById("form-feedback");

function showFieldError(elementId, message) {
    document.getElementById(elementId).textContent = message;
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameVal = document.getElementById("sender-name").value.trim();
    const emailVal = document.getElementById("sender-email").value.trim();
    const topicVal = document.getElementById("inquiry-topic").value;
    const dateVal = document.getElementById("follow-up-date").value;
    const codeVal = document.getElementById("ref-code").value.trim();
    const messageVal = document.getElementById("sender-message").value.trim();
    const consentChecked = document.getElementById("consent-check").checked;
    const selectedMethod = document.querySelector('input[name="contactMethod"]:checked').value;

    let isValid = true;

    // Name validation (3-40 chars)
    if (nameVal.length < 3 || nameVal.length > 40) {
        showFieldError("error-name", "Please enter a name between 3 and 40 characters.");
        isValid = false;
    } else {
        showFieldError("error-name", "");
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
        showFieldError("error-email", "Please enter a valid email address.");
        isValid = false;
    } else {
        showFieldError("error-email", "");
    }

    // Topic validation
    if (!topicVal) {
        showFieldError("error-topic", "Please select an inquiry topic.");
        isValid = false;
    } else {
        showFieldError("error-topic", "");
    }

    // Date validation
    if (!dateVal) {
        showFieldError("error-date", "Please select a preferred follow-up date.");
        isValid = false;
    } else {
        showFieldError("error-date", "");
    }

    // 4-digit code validation
    if (!/^[0-9]{4}$/.test(codeVal)) {
        showFieldError("error-code", "Please enter a valid 4-digit numeric code.");
        isValid = false;
    } else {
        showFieldError("error-code", "");
    }

    // Message validation (10-500 chars)
    if (messageVal.length < 10 || messageVal.length > 500) {
        showFieldError("error-message", "Message must be between 10 and 500 characters.");
        isValid = false;
    } else {
        showFieldError("error-message", "");
    }

    // Consent checkbox validation
    if (!consentChecked) {
        showFieldError("error-consent", "You must confirm accuracy before submitting.");
        isValid = false;
    } else {
        showFieldError("error-consent", "");
    }

    feedbackBanner.hidden = false;

    if (!isValid) {
        feedbackBanner.className = "feedback-banner is-error";
        feedbackBanner.textContent = "Submission blocked: Please fix the highlighted errors above and try again.";
        return;
    }

    feedbackBanner.className = "feedback-banner";
    feedbackBanner.textContent = `Thank you, ${nameVal}! Your inquiry regarding "${topicVal}" (preferred contact: ${selectedMethod}, target date: ${dateVal}) has been validated and recorded locally.`;
});

contactForm.addEventListener("reset", function () {
    feedbackBanner.hidden = true;
    ["error-name", "error-email", "error-topic", "error-date", "error-code", "error-message", "error-consent"].forEach(function (id) {
        showFieldError(id, "");
    });
});

// Initialize gallery on page load
renderProjects(projectsData);