
// ==============================
// VISITOR COUNTER
// ==============================

let visitors = 0;

try {

    visitors = Number(localStorage.getItem("visitors")) || 0;

    // Count visitor only once per browser session
    if (!sessionStorage.getItem("visited")) {

        visitors++;

        localStorage.setItem("visitors", visitors);
        sessionStorage.setItem("visited", "true");

    }

} catch (error) {

    // Fallback if browser blocks storage
    visitors = 1;

}

// Display visitor count
document.getElementById("visitorCount").textContent =
    "Visitor (" + visitors + ")";


// ==============================
// SCROLL FADE ANIMATION
// ==============================

const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            // Show element when it enters the screen
            entry.target.classList.add("show");

        }

        // Do not remove show when element leaves the screen

    });

}, {

    threshold: 0.15

});

// Apply observer to every fade-in element
fadeElements.forEach(function (element) {

    observer.observe(element);

});


// ==============================
// WATCH DETAILS MODAL
// ==============================

document.querySelectorAll(".buy-btn").forEach(function (button) {

    button.addEventListener("click", function () {

        let watchName = this.getAttribute("data-name");
        let watchImage = this.getAttribute("data-image");
        let watchDescription = this.getAttribute("data-description");

        document.getElementById("modalWatchName").textContent =
            watchName;

        document.getElementById("modalWatchImage").src =
            watchImage;

        document.getElementById("modalWatchImage").alt =
            watchName;

        document.getElementById("modalWatchDescription").textContent =
            watchDescription;

    });

});


// ==============================
// NAVBAR ACTIVE LINK
// ==============================

const navLinks = document.querySelectorAll(".navbar .nav-link");

const sections = [
    document.querySelector("#smart-collection"),
    document.querySelector("#vintage-blast"),
    document.querySelector("#luxury-wear"),
    document.querySelector("#about-us")
];

function setActiveLink(id) {

    navLinks.forEach(function (link) {

        const linkSection = link.getAttribute("href").split("#")[1];

        if (linkSection === id) {

            link.classList.add("active");

        } else if (id === "home" && link.textContent.trim() === "Home") {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });

}


// ==============================
// NAVBAR CLICK AND COLLAPSE
// ==============================

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        const linkSection = this.getAttribute("href").split("#")[1];

        if (linkSection) {

            setActiveLink(linkSection);

        } else {

            setActiveLink("home");

        }

        // Close mobile navbar after clicking
        const navbar = document.querySelector("#collapsibleNavId");

        const bsCollapse = bootstrap.Collapse.getInstance(navbar);

        if (bsCollapse) {

            bsCollapse.hide();

        }

    });

});


// ==============================
// NAVBAR SCROLL DETECTION
// ==============================

function updateNavbar() {

    let current = "home";

    sections.forEach(function (section) {

        if (section && window.scrollY >= section.offsetTop - 150) {

            current = section.id;

        }

    });

    setActiveLink(current);

}

window.addEventListener("scroll", updateNavbar);
window.addEventListener("load", updateNavbar);


// ==============================
// BACK TO TOP BUTTON
// ==============================

let topButton = document.createElement("button");

topButton.id = "backToTop";
topButton.textContent = "↑";

document.body.appendChild(topButton);

Object.assign(topButton.style, {

    position: "fixed",
    bottom: "25px",
    right: "25px",
    background: "#b08d45",
    color: "#17120d",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    fontSize: "22px",
    cursor: "pointer",
    display: "none",
    zIndex: "999"

});


// ==============================
// BACK TO TOP FUNCTIONALITY
// ==============================

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topButton.style.display = "block";

    } else {

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});


// ==============================
// LIVE DATE AND TIME
// ==============================

function updateDateTime() {

    let now = new Date();

    let date = now.toLocaleDateString("en-PK", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    let time = now.toLocaleTimeString("en-PK", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });

    document.querySelectorAll(".live-date").forEach(function (element) {
        element.textContent = date;
    });

    document.querySelectorAll(".live-time").forEach(function (element) {
        element.textContent = time;
    });

}

updateDateTime();
setInterval(updateDateTime, 1000);


// ==============================
// HTML5 GEOLOCATION
// ==============================

function getUserLocation() {

    let locationElements = document.querySelectorAll(".live-location");

    if (!navigator.geolocation) {

        locationElements.forEach(function (element) {
            element.textContent = "Geolocation not supported";
        });

        return;

    }

    navigator.geolocation.getCurrentPosition(

        function (position) {

            let latitude = position.coords.latitude.toFixed(4);
            let longitude = position.coords.longitude.toFixed(4);

            locationElements.forEach(function (element) {

                element.textContent =
                    "Latitude: " + latitude +
                    " | Longitude: " + longitude;

            });

        },

        function () {

            locationElements.forEach(function (element) {
                element.textContent = "Location permission denied";
            });

        }

    );

}

getUserLocation();


// ==============================
// WATCH IMAGE GALLERY
// ==============================

const galleryModal = document.getElementById("galleryModal");

galleryModal.addEventListener("show.bs.modal", function (event) {

    let clickedImage = event.relatedTarget;

    let imageSource = clickedImage.getAttribute("data-gallery-image");

    let galleryImage = document.getElementById("galleryImage");

    galleryImage.src = imageSource;
    galleryImage.alt = clickedImage.alt;

});


// ==============================
// BUY NOW MODAL
// ==============================

const purchaseModal = document.getElementById("purchaseModal");

purchaseModal.addEventListener("show.bs.modal", function (event) {

    let clickedButton = event.relatedTarget;

    let watchName = clickedButton.getAttribute("data-name");
    let watchImage = clickedButton.getAttribute("data-image");
    let watchDescription = clickedButton.getAttribute("data-description");
    let watchPrice = clickedButton.getAttribute("data-price");

    document.getElementById("purchaseWatchName").textContent = watchName;

    document.getElementById("purchaseWatchImage").src = watchImage;

    document.getElementById("purchaseWatchImage").alt = watchName;

    document.getElementById("purchaseWatchDescription").textContent =
        watchDescription;

    document.getElementById("purchaseWatchPrice").textContent = watchPrice;

});


// ==============================
// CONFIRM PURCHASE
// ==============================

const purchaseForm = document.getElementById("purchaseForm");

purchaseForm.addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Thank you for choosing ALberto Clocks! Your purchase request has been submitted successfully.");

    purchaseForm.reset();

    let modalInstance = bootstrap.Modal.getInstance(purchaseModal);

    modalInstance.hide();

});
