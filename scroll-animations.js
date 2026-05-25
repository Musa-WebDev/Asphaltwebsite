/* Feature flag: only enable the hidden reveal states when JavaScript is active. */
document.documentElement.classList.add("has-scroll-animations");

/* Shared bootstrapping: wait until the DOM exists before collecting reveal elements. */
document.addEventListener("DOMContentLoaded", function () {
    initScrollAnimations();
});

/* Motion preference check: respect users who have asked for reduced animation. */
function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* Reveal query helper: collect every element that opted into scroll animations. */
function getRevealElements() {
    return Array.prototype.slice.call(document.querySelectorAll(".reveal"));
}

/* Delay parser: convert the HTML data-delay value into a usable CSS custom property. */
function applyRevealTiming(element) {
    var delay = element.getAttribute("data-delay");

    if (!delay) {
        return;
    }

    element.style.setProperty("--reveal-delay", delay + "ms");
}

/* Visibility setter: add or remove the active class so CSS can animate the element. */
function setRevealState(element, isVisible) {
    if (isVisible) {
        element.classList.add("is-visible");
        return;
    }

    element.classList.remove("is-visible");
}

/* Observer callback: reveal items when they enter view and hide them again when they leave. */
function handleRevealEntries(entries) {
    entries.forEach(function (entry) {
        setRevealState(entry.target, entry.isIntersecting);
    });
}

/* Observer factory: configure when an element is considered visible in the viewport. */
function createRevealObserver() {
    return new IntersectionObserver(handleRevealEntries, {
        threshold: 0.18,
        rootMargin: "0px 0px -12% 0px"
    });
}

/* Fallback helper: show everything immediately when animation should not run. */
function showAllRevealElements(elements) {
    elements.forEach(function (element) {
        setRevealState(element, true);
    });
}

/* Scroll animation bootstrap: prepare delays, create the observer, and start observing elements. */
function initScrollAnimations() {
    var revealElements = getRevealElements();

    if (revealElements.length === 0) {
        return;
    }

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
        showAllRevealElements(revealElements);
        return;
    }

    var observer = createRevealObserver();

    revealElements.forEach(function (element) {
        applyRevealTiming(element);
        observer.observe(element);
    });
}
