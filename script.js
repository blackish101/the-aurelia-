// Booking page validation + success modal
document.addEventListener('DOMContentLoaded', () => {
  // Only run on booking page
  if (!document.querySelector('.booking-btn')) return;

  const bookingBtn = document.querySelector('.booking-btn');
  const arrivalInput = document.querySelector('input[placeholder="mm/dd/yyyy"]'); // first date input
  const departureInput = document.querySelectorAll('input[placeholder="mm/dd/yyyy"]')[1]; // second date input

  // Create error warning box (red)
  const errorBox = document.createElement('div');
  errorBox.className = 'error-warning';
  errorBox.style.display = 'none';
  document.body.appendChild(errorBox);

  // Create success modal (green-ish futuristic)
  const bookingModal = document.createElement('div');
  bookingModal.className = 'booking-modal';
  bookingModal.innerHTML = `
    <div class="modal-content">
      <h2>Quantum Sync Initialized</h2>
      <p>Your dimensional alignment has been successfully queued.</p>
      <p>Expect neural confirmation within the next resonance cycle.</p>
      <button class="modal-close">Close Portal</button>
    </div>
  `;
  document.body.appendChild(bookingModal);

  // Show error message
  function showError(message) {
    errorBox.innerHTML = `⚠️ ${message}`;
    errorBox.style.display = 'block';
    setTimeout(() => {
      errorBox.style.display = 'none';
    }, 5000); // hide after 5 seconds
  }

  // Validate & submit
  bookingBtn.addEventListener('click', () => {
    const arrivalValue = arrivalInput.value.trim();
    const departureValue = departureInput.value.trim();

    // Reset error
    errorBox.style.display = 'none';

    // Check arrival date
    if (!arrivalValue) {
      showError("Please select an arrival threshold date.");
      arrivalInput.focus();
      return;
    }

    // Check departure date
    if (!departureValue) {
      showError("Please select a departure vector date.");
      departureInput.focus();
      return;
    }

    // Optional: check if departure is after arrival (bonus validation)
    const arrivalDate = new Date(arrivalValue);
    const departureDate = new Date(departureValue);
    if (departureDate <= arrivalDate) {
      showError("Departure date must be after arrival date.");
      departureInput.focus();
      return;
    }

    // All valid → show success modal
    bookingModal.style.display = 'flex';

    // Clear form
    arrivalInput.value = '';
    departureInput.value = '';
  });

  // Close success modal
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal || e.target.classList.contains('modal-close')) {
      bookingModal.style.display = 'none';
    }
  });
});


// CONTACT FORM SCRIPT - THE AURELIA
document.addEventListener("DOMContentLoaded", () => {
  // ── SELECTORS & INITIALIZATION ──
  const contactForm = document.getElementById("contactForm");

  if (!contactForm) return; // exit early if no form on this page

  const submitBtn = contactForm.querySelector("button[type='submit']");
  const originalButtonText = submitBtn.textContent.trim(); // save once

  // ── FORM SUBMIT HANDLING ──
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Remove ALL previous status messages
    this.querySelectorAll(".status-msg").forEach((el) => el.remove());

    // Get trimmed values
    const name = document.getElementById("userName").value.trim();
    const email = document.getElementById("userEmail").value.trim();
    const message = document.getElementById("userMessage").value.trim();

    // ── VALIDATION ──
    let errorMessage = "";
    let focusFieldId = null;

    // 1. Name: required + minimum length 3 characters
    if (!name) {
      errorMessage = "⚠️ Full Identity Name is required.";
      focusFieldId = "userName";
    } else if (name.length < 3) {
      errorMessage =
        "⚠️ Full Identity Name must be at least 3 characters long.";
      focusFieldId = "userName";
    }
    // 2. Email: required + better basic validation
    else if (!email) {
      errorMessage = "⚠️ Neural Mail Address is required.";
      focusFieldId = "userEmail";
    } else if (
      !email.includes("@") ||
      !email.includes(".") ||
      email.indexOf("@") === 0 || // no @ at start
      email.indexOf("@") === email.length - 1 || // no @ at end
      email.lastIndexOf(".") < email.indexOf("@") || // . must be after @
      email.lastIndexOf(".") === email.length - 1 // no . at end
    ) {
      errorMessage = "⚠️ Please enter a valid Neural Mail Address.";
      focusFieldId = "userEmail";
    }
    // 3. Message: required
    else if (!message) {
      errorMessage = "⚠️ Resonance message cannot be empty.";
      focusFieldId = "userMessage";
    }

    if (errorMessage) {
      displayInPageStatus(errorMessage, "error");
      if (focusFieldId) document.getElementById(focusFieldId).focus();
      return;
    }

    // ── SUCCESS PATH ──
    submitBtn.disabled = true;
    submitBtn.classList.add("loading");
    submitBtn.textContent = "SYNCHRONIZING...";

    // Fake processing delay
    setTimeout(() => {
      const successText = `🚀 Transmission accepted!\nIdentity: ${name}\nThe Aurelia core has synchronized your resonance.`;

      displayInPageStatus(successText, "success");

      // Reset everything
      submitBtn.disabled = false;
      submitBtn.classList.remove("loading");
      submitBtn.textContent = originalButtonText;
      contactForm.reset();
    }, 1800);
  });

  // ── REUSABLE STATUS MESSAGE FUNCTION ──
  function displayInPageStatus(text, type) {
    const statusDiv = document.createElement("div");
    statusDiv.className = "status-msg";
    statusDiv.textContent = text;

    // Shared styles
    statusDiv.style.marginTop = "1.5rem";
    statusDiv.style.padding = "1rem 1.25rem";
    statusDiv.style.borderRadius = "6px";
    statusDiv.style.border = "1px solid";
    statusDiv.style.fontSize = "1rem";
    statusDiv.style.lineHeight = "1.5";
    statusDiv.style.whiteSpace = "pre-wrap"; // respect \n line breaks

    if (type === "error") {
      statusDiv.style.color = "#ff4d4d";
      statusDiv.style.backgroundColor = "rgba(255, 77, 77, 0.08)";
      statusDiv.style.borderColor = "rgba(255, 77, 77, 0.4)";
    } else {
      statusDiv.style.color = "#d4af37";
      statusDiv.style.backgroundColor = "rgba(212, 175, 55, 0.08)";
      statusDiv.style.borderColor = "rgba(212, 175, 55, 0.4)";
    }

    contactForm.appendChild(statusDiv);
  }
});


//   REVEAL ON SCROLL ANIMATION 

document.addEventListener("DOMContentLoaded", () => {

  // Select all elements we want to reveal when they enter viewport
  const revealItems = document.querySelectorAll(
    ".amenity-row, .custom-domain-box, .amenities-title, .amenities-intro"
  );

  // Options for IntersectionObserver
  const options = {
    root: null,                 // viewport
    rootMargin: "0px",          
    threshold: 0.15             // trigger when 15% of element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      // If element is visible
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
       ;
      }
    
    });
  }, options);

  // Start observing every selected element
  revealItems.forEach(item => {
    // Give it the base class right away
    item.classList.add("reveal-on-scroll");
    observer.observe(item);
  });

});




//Search and Filter Reviews


// 1. Select the search input and all the review cards
const searchInput = document.getElementById('resonanceSearch');
const cards = document.querySelectorAll('.review-card');

// 2. Add the event listener for 'input' (triggers on every character typed)
searchInput.addEventListener('input', function(event) {
    // Get the text the user typed and make it lowercase (for easier matching)
    const searchTerm = event.target.value.toLowerCase();

    cards.forEach(card => {
        // Get all text inside the card (Name, Review, Badge)
        const cardContent = card.textContent.toLowerCase();

        // 3. Logic: If the content includes the search term, show it. Otherwise, hide it.
        if (cardContent.includes(searchTerm)) {
            card.style.display = "block"; // Show
            card.style.opacity = "1";
        } else {
            card.style.display = "none";  // Hide
        }
    });
});