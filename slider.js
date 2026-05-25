/* Shared bootstrapping: wait for the DOM before attaching UI behaviors. */
document.addEventListener("DOMContentLoaded", function () {
    updateFooterYear();
    startHomepageSlider();
    initContactForm();
});

/* Footer helper: inject the current year into the shared footer placeholder. */
function updateFooterYear() {
    var yearTarget = document.querySelector("[data-year]");

    if (yearTarget) {
        yearTarget.textContent = new Date().getFullYear();
    }
}

/* Slider source parser: read the pipe-separated image list from the HTML data attribute. */
function getSliderSources(sliderImage) {
    return (sliderImage.getAttribute("data-slider-images") || "")
        .split("|")
        .map(function (value) {
            return value.trim();
        })
        .filter(Boolean);
}

/* Homepage slider: rotate the showcase image on a timed loop when multiple images exist. */
function startHomepageSlider() {
    var sliderImage = document.querySelector("[data-slider-image]");

    if (!sliderImage) {
        return;
    }

    var sources = getSliderSources(sliderImage);

    if (sources.length <= 1) {
        return;
    }

    var index = 0;

    window.setInterval(function () {
        index = (index + 1) % sources.length;
        sliderImage.src = sources[index];
    }, 4500);
}

/* Status renderer: centralize the contact form feedback message and state classes. */
function setContactStatus(statusElement, message, stateClass) {
    if (!statusElement) {
        return;
    }

    statusElement.textContent = message;
    statusElement.classList.remove("is-error", "is-success");

    if (stateClass) {
        statusElement.classList.add(stateClass);
    }
}

/* Mailto builder: generate a pre-filled email link from the visitor's submitted values. */
function buildMailtoLink(recipient, nameValue, emailValue, messageValue) {
    var subject = encodeURIComponent("Website enquiry from " + nameValue.trim());
    var body = encodeURIComponent(
        "Name: " + nameValue.trim() +
        "\nEmail: " + emailValue.trim() +
        "\n\nMessage:\n" + messageValue.trim()
    );

    return "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
}

/* Contact form submit handler: validate fields, then open the user's mail app safely. */
function handleContactSubmit(event) {
    event.preventDefault();

    var contactForm = event.currentTarget;
    var status = contactForm.querySelector(".form-status");

    if (!contactForm.reportValidity()) {
        setContactStatus(status, "Please complete all required fields first.", "is-error");
        return;
    }

    var recipient = contactForm.getAttribute("data-recipient") || "";
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");

    if (!recipient || !name || !email || !message) {
        setContactStatus(status, "The contact form is missing some required settings.", "is-error");
        return;
    }

    setContactStatus(status, "Opening your email app...", "is-success");
    window.location.href = buildMailtoLink(recipient, name.value, email.value, message.value);
}

/* Contact form setup: attach the shared submit behavior only when the form exists. */
function initContactForm() {
    var contactForm = document.querySelector("#contact-form");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", handleContactSubmit);
}
