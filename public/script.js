/* Auto-generated JS from src/js/ */

/* --- main.js --- */
/* ==========================================================================
   Global Configuration & State
   ========================================================================== */
const API_URL_DATES = "https://crm.sajanshah.com/api/v1/getSolSeminarDates";
const API_URL_SUBMIT = "https://www.sajanshah.com/wp-json/event/v1/submit";
const API_SC = "fce8dd5a-9a64-4700-b19b-b1d14bf4d109";

// Fallback dates in case API fails or CORS block occurs
const FALLBACK_SEMINAR_DATES = [
  {
    seminar_id: "6607",
    seminar_date: "22-11-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "GandhiNagar Town Hall, Sector-17, Gandhinagar, Gujarat 382017.",
    seminar_venue_link: "https://maps.app.goo.gl/K6s3UQD8Q8y3Z56U9",
    seminar_status: 1, // Sold out
  },
  {
    seminar_id: "6617",
    seminar_date: "24-11-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "GandhiNagar Town Hall, Sector-17, Gandhinagar, Gujarat 382017.",
    seminar_venue_link: "https://maps.app.goo.gl/K6s3UQD8Q8y3Z56U9",
    seminar_status: 0, // Available
  },
  {
    seminar_id: "6627",
    seminar_date: "27-11-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "Dr. Shyama Prasad Mukherjee Auditorium, RTO Rd, Ramol, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/vV8G2wexjX6yv7zC9",
    seminar_status: 0,
  },
  {
    seminar_id: "6618",
    seminar_date: "29-11-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "Rukmani Ben Bhavsar AC Hall, 16, Ram Nagar, Sabarmati, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/H4i6Z6Sdx6yv7zC9",
    seminar_status: 0,
  },
  {
    seminar_id: "6621",
    seminar_date: "01-12-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "Saheed Mangal Pandey Auditorium, Nikol Gam Rd, Opp Shiromani Bungalows, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/L5j7Z6Sdx6yv7zC9",
    seminar_status: 0,
  },
  {
    seminar_id: "6623",
    seminar_date: "04-12-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "Pandit Deendayal Upadhyay Auditorium, Rajpath Rangoli Rd, Bodakdev, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/J6k7Z6Sdx6yv7zC9",
    seminar_status: 0,
  },
  {
    seminar_id: "6625",
    seminar_date: "05-12-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "H.K. Auditorium, HK College Campus, Ashram Road, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/T7m7Z6Sdx6yv7zC9",
    seminar_status: 0,
  },
  {
    seminar_id: "6626",
    seminar_date: "06-12-2026",
    seminar_time: "8:00 PM - 10:00 PM",
    seminar_venue:
      "H.K. Auditorium, HK College Campus, Ashram Road, Ahmedabad.",
    seminar_venue_link: "https://maps.app.goo.gl/T7m7Z6Sdx6yv7zC9",
    seminar_status: 0,
  },
];

let activeSeminars = [];

/* ==========================================================================
   Page Initialization & Event Listeners
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  document.getElementById("current-year").textContent =
    new Date().getFullYear();

  // Load seminars list
  fetchSeminarDates();

  // Setup FAQ accordions
  setupFaqAccordions();

  // Close modal on escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeBookingModal();
      closeLegalModal();
      closeVideoModal();
    }
  });

  // Close modal when clicking overlay background
  const modalOverlay = document.getElementById("booking-modal");
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeBookingModal();
    }
  });

  // Close mobile navigation menu on clicking a nav link
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      document.getElementById("nav-menu").classList.remove("active");
    });
  });
});

/* ==========================================================================
   Mobile Navigation Toggle
   ========================================================================== */
function toggleMobileMenu() {
  const menu = document.getElementById("nav-menu");
  const toggleBtn = document.getElementById("menu-toggle-btn");
  menu.classList.toggle("active");

  // Toggle icon between bars and times
  const icon = toggleBtn.querySelector("i");
  if (menu.classList.contains("active")) {
    icon.className = "fa-solid fa-xmark";
  } else {
    icon.className = "fa-solid fa-bars";
  }
}

/* ==========================================================================
   Leaders Endorsement Slider
   ========================================================================== */
function scrollSlider(direction) {
  const container = document.getElementById("leader-slider");
  const scrollAmount = 300; // Scroll width of 1 card + gap
  if (container) {
    container.scrollBy({
      left: direction * scrollAmount,
      behavior: "smooth",
    });
  }
}

/* ==========================================================================
   Video Testimonial Tabs Switcher
   ========================================================================== */
function switchTestimonialTab(tab) {
  const btnParents = document.getElementById("tab-parents");
  const btnStudents = document.getElementById("tab-students");
  const gridParents = document.getElementById("parents-videos");
  const gridStudents = document.getElementById("students-videos");

  if (tab === "parents") {
    btnParents.classList.add("active");
    btnStudents.classList.remove("active");
    gridParents.classList.add("active");
    gridStudents.classList.remove("active");
  } else {
    btnParents.classList.remove("active");
    btnStudents.classList.add("active");
    gridParents.classList.remove("active");
    gridStudents.classList.add("active");
  }
}

/* ==========================================================================
   FAQ Accordions Setup
   ========================================================================== */
function setupFaqAccordions() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all open FAQs
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Open selected FAQ if it was not already active
      if (!isActive) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* ==========================================================================
   Dynamic Upcoming Events Fetch
   ========================================================================== */
async function fetchSeminarDates() {
  const container = document.getElementById("events-loader-container");

  try {
    const response = await fetch(API_URL_DATES, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sc: API_SC }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const serverDates = data.seminar_dates || [];

    if (serverDates.length > 0) {
      activeSeminars = serverDates;
    } else {
      activeSeminars = FALLBACK_SEMINAR_DATES;
    }
  } catch (error) {
    console.error(
      "Error fetching live seminar dates, falling back to static config:",
      error,
    );
    activeSeminars = FALLBACK_SEMINAR_DATES;
  }

  // Render active upcoming seminars
  renderSeminars(activeSeminars);
  // Populate registration locations
  populateLocationsDropdown(activeSeminars);
}

function isDateInPast(dateStr) {
  // Format assumed: DD-MM-YYYY
  const parts = dateStr.split("-");
  if (parts.length !== 3) return false;

  const day = parseInt(parts[0], 10);
  const month = parseInt(parts[1], 10) - 1; // 0-indexed month
  const year = parseInt(parts[2], 10);

  const seminarDate = new Date(year, month, day);
  const now = new Date();

  // Compare date components in IST equivalents
  const currentDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
  );

  if (seminarDate < currentDate) return true;
  if (seminarDate > currentDate) return false;

  // If date is today, check if it's past 10 PM
  return now.getHours() >= 22;
}

function renderSeminars(seminars) {
  const container = document.getElementById("events-loader-container");
  container.innerHTML = ""; // Clear loader

  // Filter out past events
  const upcomingSeminars = seminars.filter(
    (item) => !isDateInPast(item.seminar_date),
  );

  if (upcomingSeminars.length === 0) {
    container.innerHTML = `
      <div class="loader-placeholder" style="grid-column: 1/-1;">
        <i class="fa-solid fa-calendar-xmark" style="color: #ef4444;"></i>
        <h3>No Upcoming Seminars Scheduled</h3>
        <p>Stay tuned! New dates will be announced soon.</p>
      </div>
    `;
    return;
  }

  upcomingSeminars.forEach((event, index) => {
    const isSoldOut = parseInt(event.seminar_status) === 1;
    const cardEl = document.createElement("div");
    cardEl.className = "event-card";

    cardEl.innerHTML = `
      <span class="event-status-badge ${isSoldOut ? "sold-out" : "upcoming"}">
        ${isSoldOut ? "SOLD OUT" : "SEATS AVAILABLE"}
      </span>
      <div class="event-date">${event.seminar_date}</div>
      <div class="event-details">
        <div class="event-info-row">
          <i class="fa-solid fa-clock"></i>
          <div><strong>Time:</strong> ${event.seminar_time}</div>
        </div>
        <div class="event-info-row">
          <i class="fa-solid fa-location-dot"></i>
          <div>
            <strong>Venue:</strong> ${event.seminar_venue}
            <br />
            <a href="${event.seminar_venue_link}" target="_blank" rel="noopener noreferrer">
              <i class="fa-solid fa-map-location-dot"></i> Directions (Google Maps)
            </a>
          </div>
        </div>
      </div>
      <div class="card-footer mt-3">
        ${
          isSoldOut
            ? `
          <button class="cta-button primary-cta event-booking-btn" style="background-color: #ef4444; cursor: not-allowed; box-shadow: none;" disabled>
            <i class="fa-solid fa-ban"></i> Tickets Sold Out
          </button>
        `
            : `
          <button class="cta-button primary-cta event-booking-btn pulse-animation" onclick="openBookingModal('${event.seminar_id || event.id}')">
            <i class="fa-solid fa-ticket"></i> Reserve Your Free Seats Now!
          </button>
        `
        }
      </div>
    `;
    container.appendChild(cardEl);
  });
}

function populateLocationsDropdown(seminars) {
  const dropdown = document.getElementById("seminar_id");
  // Clear any existing options except first
  dropdown.innerHTML =
    '<option value="" disabled selected>Select Preferred Location</option>';

  // Filter out past events
  const upcomingSeminars = seminars.filter(
    (item) => !isDateInPast(item.seminar_date),
  );

  upcomingSeminars.forEach((event) => {
    const isSoldOut = parseInt(event.seminar_status) === 1;
    const option = document.createElement("option");
    option.value = event.seminar_id || event.id || "";
    option.disabled = isSoldOut;

    // Shorten address for option text
    const shortVenue = event.seminar_venue.split(",")[0] || event.seminar_venue;

    option.textContent = `${shortVenue} (${event.seminar_date}) - ${isSoldOut ? "Sold Out" : "Available"}`;
    dropdown.appendChild(option);
  });
}

/* ==========================================================================
   Modal Functions & Booking Logic
   ========================================================================== */
function openBookingModal(preselectedSeminarId = null) {
  const modal = document.getElementById("booking-modal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Stop page scrolling

  // Show form, hide success
  document.getElementById("booking-form-wrapper").classList.remove("hidden");
  document.getElementById("booking-success-wrapper").classList.add("hidden");

  // Preselect venue if provided
  if (preselectedSeminarId) {
    const dropdown = document.getElementById("seminar_id");
    dropdown.value = preselectedSeminarId;
  }
}

function closeBookingModal() {
  const modal = document.getElementById("booking-modal");
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Restore page scrolling

  // Clear form
  document.getElementById("sol-booking-form").reset();
  document.getElementById("submit-error-container").style.display = "none";
  document.getElementById("submit-error-container").textContent = "";
}

async function handleFormSubmission(event) {
  event.preventDefault();

  const form = event.target;
  const errorContainer = document.getElementById("submit-error-container");
  const submitBtn = document.getElementById("submit-btn-el");
  const btnText = document.getElementById("btn-text");
  const btnLoader = document.getElementById("btn-loader");

  errorContainer.style.display = "none";
  errorContainer.textContent = "";

  // Form values
  const fullname = document.getElementById("fullname").value.trim();
  const mobile_number = document.getElementById("mobile_number").value.trim();
  const email = document.getElementById("email").value.trim();
  const no_of_people = document.getElementById("no_of_people").value;
  const seminar_id = document.getElementById("seminar_id").value;

  // Validation
  if (!fullname || !mobile_number || !email || !no_of_people || !seminar_id) {
    errorContainer.textContent = "Please fill out all required fields.";
    errorContainer.style.display = "block";
    return;
  }

  if (!/^[0-9]{10}$/.test(mobile_number)) {
    errorContainer.textContent =
      "Please enter a valid 10-digit WhatsApp mobile number.";
    errorContainer.style.display = "block";
    return;
  }

  // UI Loading State
  submitBtn.disabled = true;
  btnText.classList.add("hidden");
  btnLoader.classList.remove("hidden");

  const formData = {
    fullname,
    mobile_number,
    email,
    no_of_people,
    seminar_id,
  };

  try {
    const response = await fetch(API_URL_SUBMIT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (result.success === true || response.status === 200) {
      // Transition to success screen
      document.getElementById("booking-form-wrapper").classList.add("hidden");
      document
        .getElementById("booking-success-wrapper")
        .classList.remove("hidden");
      form.reset();
    } else {
      throw new Error(result.message || "An error occurred during submission.");
    }
  } catch (error) {
    console.error("Error submitting booking form:", error);
    errorContainer.textContent =
      error.message ||
      "Failed to submit registration. Please check your internet connection and try again.";
    errorContainer.style.display = "block";
  } finally {
    // UI Reset State
    submitBtn.disabled = false;
    btnText.classList.remove("hidden");
    btnLoader.classList.add("hidden");
  }
}

/* ==========================================================================
   Legal Document Modal Content & Functions
   ========================================================================== */
const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "Sajan Shah Foundation",
    lastUpdated: "Last Updated: April 1, 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          'Sajan Shah Foundation ("Foundation", "we", "our", or "us") is committed to safeguarding your privacy and ensuring a secure and transparent user experience across all our platforms.<br><br>This Privacy Policy outlines how we collect, use, store, and protect your personal information when you interact with our services, including: Official Website, Sajan Shah Mobile Application, AI Sajan Shah Platform, Events, Programs, and Webinars, Live to Inspire Charitable Trust, United First Initiative.<br><br>By accessing or using our platforms, you acknowledge that you have read, understood, and agreed to this Privacy Policy.',
      },
      {
        title: "2. Scope of Policy",
        content:
          "This Policy applies to all users engaging with Sajan Shah Foundation through digital platforms, applications, events, and offline interactions.",
      },
      {
        title: "3. Information We Collect",
        subs: [
          {
            title: "3.1 Information You Provide",
            content:
              "We may collect personal information voluntarily provided by you, including: Full Name, Email Address, Phone Number, Residential Address, Payment-related details (processed via secure third-party gateways). This information is collected when you register, make purchases, or communicate with us.",
          },
          {
            title: "3.2 Information Collected Automatically",
            content:
              "We may automatically collect certain technical and usage data, including: IP Address, Device and Browser Information, Website/App Usage Behavior, Interaction Data. This helps us enhance functionality and user experience.",
          },
          {
            title: "3.3 AI Interaction Data",
            content:
              "When you use AI Sajan Shah: Conversations may be stored and analyzed, Data may be used to improve AI performance, Users are advised not to share sensitive or confidential information, Confidentiality of AI interactions cannot be guaranteed.",
          },
        ],
      },
      {
        title: "4. Purpose of Data Collection",
        content:
          "We use your information for the following purposes: To provide and manage our services, To personalize user experience, To process transactions securely, To communicate updates, offers, and notifications, To analyze performance and improve services.",
      },
      {
        title: "5. Sharing of Information",
        content:
          "We do not sell your personal information. We may share your data with: Payment gateway providers, Webinar and communication platforms, Technical and analytics service providers. Such parties are required to maintain confidentiality and comply with applicable laws. We may also disclose information where required by law or to protect rights, safety, or property.",
      },
      {
        title: "6. Payment Security",
        content:
          "All financial transactions are processed through secure third-party payment gateways. Sajan Shah Foundation does not store your credit or debit card information.",
      },
      {
        title: "7. Cookies and Tracking Technologies",
        content:
          "We use cookies and similar technologies to: Improve website functionality, Analyze user behavior, Deliver personalized content. You may disable cookies through your browser settings; however, some features may be limited.",
      },
      {
        title: "8. Data Security",
        content:
          "We implement industry-standard security measures, including: Secure server infrastructure, Controlled access to data, Periodic security reviews. While we strive to protect your data, no method of transmission over the internet is completely secure.",
      },
      {
        title: "9. User Rights",
        content:
          "You have the right to: Access your personal data, Request correction of inaccurate information, Request deletion of your data, Opt out of marketing communications. To exercise these rights, please contact us using the details provided below.",
      },
      {
        title: "10. Data Retention",
        content:
          "We retain personal data only for as long as necessary to: Fulfill the purposes outlined in this Policy, Comply with legal and regulatory obligations, Support legitimate business requirements.",
      },
      {
        title: "11. Third-Party Links",
        content:
          "Our platforms may contain links to external websites. Sajan Shah Foundation is not responsible for the privacy practices or content of such third-party sites.",
      },
      {
        title: "12. Children's Privacy",
        content:
          "We do not knowingly collect personal data from minors without parental consent. Parents and guardians are encouraged to monitor children's online activities.",
      },
      {
        title: "13. Events and Social Initiatives",
        content:
          "Participation in events, programs, and social initiatives may involve photography and video recording. Such content may be used for promotional, educational, and awareness purposes by the Foundation.",
      },
      {
        title: "14. International Data Transfer",
        content:
          "All data is processed and stored in India. By using our platforms, you consent to the transfer and processing of your information in India.",
      },
      {
        title: "15. Data Breach Response",
        content:
          "In the event of a data breach, Sajan Shah Foundation will take appropriate corrective measures and notify affected users as required by applicable laws.",
      },
      {
        title: "16. Changes to This Policy",
        content:
          "We reserve the right to update this Privacy Policy at any time. Changes will be effective immediately upon posting. Users are encouraged to review this Policy periodically.",
      },
      {
        title: "17. Contact Information",
        content:
          "Sajan Shah Foundation<br>8 Deepawali Complex, Near Income Tax Cross Road<br>Ashram Road, Opp. Old High Court Road<br>Ahmedabad, Gujarat – 380009, India<br>Email: support.ind@sajanshah.com",
      },
      {
        title: "18. Grievance Officer",
        content:
          "Grievance Officer — Sajan Shah Foundation<br>Email: support.ind@sajanshah.com",
      },
      {
        title: "19. Acceptance of Policy",
        content:
          "By accessing or using our platforms, you confirm that you have read, understood, and agreed to this Privacy Policy.",
      },
    ],
  },
  tos: {
    title: "Terms of Services",
    subtitle: "Sajan Shah Foundation",
    lastUpdated: "Last Updated: April 1, 2026",
    sections: [
      {
        title: "1. Acceptance of Terms",
        content:
          "By accessing this Website, accessible from https://sajanshah.com/ (and associated platforms), you agree to be bound by these Terms and Conditions of Use and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using this Website or any related services.",
      },
      {
        title: "2. Scope of Services",
        content:
          "These Terms apply to all services provided by Sajan Shah Foundation, including: Website, Sajan Shah Mobile Application, AI Sajan Shah Platform, Events, Webinars, and Programs, Books and Digital Products, Live to Inspire Charitable Trust, United First Initiative.",
      },
      {
        title: "3. Use License",
        content:
          "Permission is granted to temporarily access and download materials for personal, non-commercial use only. Under this license, you may not: Modify or copy materials, Use materials for commercial purposes, Reverse engineer any software, Remove proprietary notices, Mirror content on other platforms. Violation of these terms will result in termination of access.",
      },
      {
        title: "4. Mobile Application Usage",
        content:
          "Users of the Sajan Shah Mobile Application agree that: Account information must be accurate, Accounts are personal and non-transferable, Unauthorized use or sharing of accounts is prohibited, Subscription services (if applicable) may auto-renew unless cancelled.",
      },
      {
        title: "5. AI Sajan Shah Platform Disclaimer",
        content:
          "The AI Sajan Shah platform provides educational and informational guidance only. It does not provide: Medical advice, Legal advice, Financial advice, Psychological or therapeutic services. Users acknowledge that: AI responses are automated and may not be accurate, Decisions based on AI outputs are at the user's own risk, Sensitive or confidential information should not be shared.",
      },
      {
        title: "6. Payments, Refunds & Purchases",
        content:
          "All payments for programs, events, and products are subject to terms communicated at the time of purchase. Fees are generally non-refundable, unless explicitly stated. No refunds for accessed digital content or missed sessions. Please refer to our Refund Policy for detailed terms.",
      },
      {
        title: "7. User-Generated Content",
        content:
          "By submitting any content (including testimonials, feedback, or media), you grant Sajan Shah Foundation a non-exclusive, royalty-free right to use, display, publish, and distribute such content for promotional and business purposes.",
      },
      {
        title: "8. Media Consent",
        content:
          "By attending events, programs, or webinars, you consent to photography and video recording, and use of your image, voice, or participation in marketing, media, or promotional content.",
      },
      {
        title: "9. Disclaimer",
        content:
          'All materials and services are provided on an "as is" basis. Sajan Shah Foundation makes no warranties regarding accuracy or completeness, reliability of content, or guaranteed results or outcomes.',
      },
      {
        title: "10. Limitation of Liability",
        content:
          "Sajan Shah Foundation shall not be liable for any direct or indirect damages, loss of data, income, or opportunity, or decisions based on content or AI outputs.",
      },
      {
        title: "11. User Conduct",
        content:
          "Users agree not to engage in illegal activities, disrupt services, misuse content or platforms, or harass or harm other users. Violation may result in suspension or termination.",
      },
      {
        title: "12. Termination of Access",
        content:
          "We reserve the right to suspend or terminate access to our platforms at any time if these Terms are violated or misuse or abuse is detected.",
      },
      {
        title: "13. Intellectual Property Rights",
        content:
          "All content and branding are owned by Sajan Shah Foundation, including Sajan Shah App, AI Sajan Shah, United First, and Live to Inspire. Unauthorized use is strictly prohibited.",
      },
      {
        title: "14. Third-Party Links",
        content:
          "We are not responsible for content or practices of third-party websites linked from our platform. Use of such websites is at your own risk.",
      },
      {
        title: "15. Privacy & Data Usage",
        content:
          "Your use of this Website involves data collection and usage as described in our Privacy Policy.",
      },
      {
        title: "16. Age Restriction",
        content:
          "Users must be at least 13 years of age or have parental/guardian consent to use our services.",
      },
      {
        title: "17. Force Majeure",
        content:
          "Sajan Shah Foundation shall not be held liable for failure or delay in performance due to events beyond reasonable control, including natural disasters, technical failures, government actions, or network disruptions.",
      },
      {
        title: "18. Governing Law & Jurisdiction",
        content:
          "These Terms shall be governed by the laws of Ahmedabad, Gujarat, India. All disputes shall be subject to the exclusive jurisdiction of courts in Ahmedabad.",
      },
      {
        title: "19. Modifications to Terms",
        content:
          "We reserve the right to modify these Terms at any time. Continued use of the Website constitutes acceptance of updated Terms.",
      },
      {
        title: "20. Communication Policy",
        content:
          "By registering or providing your details, you agree to receive emails, SMS/WhatsApp messages, and calls for updates, promotions, and service-related communication. You may opt out at any time.",
      },
      {
        title: "21. Contact Information",
        content:
          "Sajan Shah Foundation<br>8 Deepawali Complex, Near Income Tax Cross Road<br>Ashram Road, Opp. Old High Court Road<br>Ahmedabad, Gujarat – 380009, India<br>Email: support.ind@sajanshah.com",
      },
      {
        title: "22. Acceptance of Terms",
        content:
          "By accessing or using our platforms, you confirm that you have read, understood, and agreed to these Terms and Conditions.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    subtitle: "Sajan Shah Foundation — Platform Use Agreement",
    lastUpdated: "Last Updated: April 1, 2026",
    sections: [
      {
        title: "1. Introduction",
        content:
          'This Terms of Service, Privacy Policy, and Platform Use Agreement ("Agreement") governs your access to and use of all platforms, services, and initiatives operated by Sajan Shah Foundation. This includes: Official Website, Sajan Shah Mobile Application, AI Sajan Shah Platform, Events, Programs, Workshops, and Webinars, Books and Digital Content, Live to Inspire Charitable Trust, United First Initiative.<br><br>By accessing or using any of our services, you agree to be legally bound by this Agreement. If you do not agree, you must discontinue use immediately.',
      },
      {
        title: "2. Nature of Services",
        content:
          "Sajan Shah Foundation provides educational, motivational, and awareness-based services, including: Personal development programs and training, Live and virtual events, Digital and physical publications, AI-based informational tools, Social and community initiatives. Activities conducted under Live to Inspire Charitable Trust and United First Initiative are aimed at social impact and community development, aligned with the United Nations Sustainable Development Goals (SDG 2030). All services are intended solely for educational and informational purposes.",
      },
      {
        title: "3. Privacy Policy",
        subs: [
          {
            title: "3.1 Information We Collect",
            content:
              "We may collect: Name, email address, phone number, Device and usage data, Application usage behavior, AI interaction data.",
          },
          {
            title: "3.2 Use of Information",
            content:
              "Your information may be used to: Provide and improve services, Personalize user experience, Communicate updates, offers, and notifications, Conduct analytics and performance tracking.",
          },
          {
            title: "3.3 AI Data Usage",
            content:
              "Interactions with AI platforms: May be stored and analyzed, May be used to improve system performance, Are not guaranteed to be confidential.",
          },
          {
            title: "3.4 Third-Party Services",
            content:
              "We may engage third-party providers for payment processing, webinar hosting, and analytics and communication tools. Such providers operate under their respective privacy policies.",
          },
        ],
      },
      {
        title: "4. User Consent & Communication",
        content:
          "By submitting your details, you consent to receive emails, phone calls, and SMS/WhatsApp communications from Sajan Shah Foundation or its authorized representatives. You may opt out at any time through provided unsubscribe mechanisms or by contacting support.",
      },
      {
        title: "5. Mobile Application & AI Platform",
        subs: [
          {
            title: "5.1 Application Use",
            content:
              "Users are required to provide accurate information. Accounts are personal and non-transferable.",
          },
          {
            title: "5.2 AI Disclaimer",
            content:
              "The AI Sajan Shah Platform provides educational and informational guidance only. It does not constitute: Medical advice, Legal advice, Financial advice, Psychological or therapeutic services. Users are solely responsible for decisions based on AI outputs.",
          },
        ],
      },
      {
        title: "6. Events, Programs & Participation",
        content:
          "By participating in any event, program, or webinar, you agree that: Sessions may be recorded, Your image, voice, or participation may be used for promotional purposes, Participation is voluntary. The Foundation does not guarantee specific results or outcomes.",
      },
      {
        title: "7. Payments, Refunds & Cancellations",
        content:
          "All payments made for programs, events, or digital products are subject to terms communicated at the time of purchase. Unless explicitly stated otherwise: Fees are non-refundable, No refunds will be issued for missed sessions or accessed digital content.",
      },
      {
        title: "8. Intellectual Property",
        content:
          "All content available through our platforms, including text, videos, programs, books, AI outputs, logos, and branding is the exclusive property of Sajan Shah Foundation. This includes associated entities such as United First Initiative and Live to Inspire Charitable Trust. Unauthorized use, reproduction, or distribution is strictly prohibited.",
      },
      {
        title: "9. Community Guidelines",
        content:
          "Users agree not to engage in abusive or harmful behavior, share inappropriate or illegal content, or spam or misuse platform features. Violation may result in suspension or termination of access.",
      },
      {
        title: "10. Results Disclaimer",
        content:
          "Sajan Shah Foundation does not guarantee personal success, academic or professional outcomes, or financial or performance improvements. Results vary based on individual effort and implementation.",
      },
      {
        title: "11. Social Initiatives",
        content:
          "Programs under Live to Inspire Charitable Trust and United First Initiative are conducted for social awareness and impact. Participation does not guarantee measurable individual outcomes or financial or personal benefits.",
      },
      {
        title: "12. Payments & Subscriptions",
        content:
          "Where applicable, subscription services may auto-renew, users are responsible for managing cancellations, and pricing is subject to change without prior notice.",
      },
      {
        title: "13. Limitation of Liability",
        content:
          "To the fullest extent permitted by law, Sajan Shah Foundation shall not be liable for direct or indirect damages, loss of data, income, or opportunity, or outcomes resulting from use of services or AI systems.",
      },
      {
        title: "14. User Responsibilities",
        content:
          "You agree to use the platform lawfully and ethically, comply with all applicable laws, and not misuse or disrupt services.",
      },
      {
        title: "15. Governing Law & Jurisdiction",
        content:
          "This Agreement shall be governed by the laws of Ahmedabad, Gujarat, India. All disputes shall be subject to the exclusive jurisdiction of courts located in Ahmedabad.",
      },
      {
        title: "16. Modifications",
        content:
          "Sajan Shah Foundation reserves the right to update or modify this Agreement at any time. Changes shall be effective immediately upon posting.",
      },
      {
        title: "17. Termination",
        content:
          "We reserve the right to suspend or terminate access to services if Terms are violated or misuse or harmful activity is detected.",
      },
      {
        title: "18. Acceptance of Terms",
        content:
          "By accessing or using any service provided by Sajan Shah Foundation, you acknowledge that you have read, understood, and agreed to this Agreement.",
      },
    ],
  },
};

function openLegalModal(type) {
  const data = LEGAL_CONTENT[type];
  if (!data) return;

  const headerEl = document.getElementById("legal-modal-header");
  const bodyEl = document.getElementById("legal-modal-body");

  headerEl.innerHTML = `
    <h2>${data.title}</h2>
    <p class="legal-subtitle">${data.subtitle}</p>
    <p class="legal-date">${data.lastUpdated}</p>
  `;

  bodyEl.innerHTML = data.sections
    .map((section) => {
      if (section.subs) {
        return `
        <div class="legal-card">
          <h3>${section.title}</h3>
          ${section.subs
            .map(
              (sub) => `
            <div class="legal-sub">
              <h4>${sub.title}</h4>
              <p>${sub.content}</p>
            </div>
          `,
            )
            .join("")}
        </div>
      `;
      }
      return `
      <div class="legal-card">
        <h3>${section.title}</h3>
        <p>${section.content}</p>
      </div>
    `;
    })
    .join("");

  const modal = document.getElementById("legal-modal");
  modal.classList.add("active");
  document.body.style.overflow = "hidden";

  // Scroll modal body to top
  bodyEl.scrollTop = 0;
  modal.querySelector(".modal-card").scrollTop = 0;
}

function closeLegalModal() {
  const modal = document.getElementById("legal-modal");
  if (modal) {
    modal.classList.remove("active");
    document.body.style.overflow = "";
  }
}

// Setup legal modal overlay click-to-close
(function () {
  var legalOverlay = document.getElementById("legal-modal");
  if (legalOverlay) {
    legalOverlay.addEventListener("click", function (e) {
      if (e.target === legalOverlay) {
        closeLegalModal();
      }
    });
  }
})();

/* ==========================================================================
   Intro Video Inline Playback
   ========================================================================== */
function playVideoInline() {
  const video = document.getElementById("cinema-video-el");
  const overlay = document.getElementById("cinema-overlay");
  const hoverLabel = document.getElementById("cinema-hover-label");
  const progressBar = document.getElementById("cinema-progress-bar");

  if (!video) return;

  // Play from start with color and sound
  video.currentTime = 0;
  video.muted = false;
  video.loop = false;
  video.controls = true;
  video.classList.add("cinema-video-active");

  // Hide decorative overlays
  if (overlay) overlay.style.display = "none";
  if (hoverLabel) hoverLabel.style.display = "none";
  if (progressBar) progressBar.style.display = "none";

  video.play();

  // When video ends, reset back to preview mode
  video.onended = function () {
    video.muted = true;
    video.loop = true;
    video.controls = false;
    video.classList.remove("cinema-video-active");

    if (overlay) overlay.style.display = "";
    if (hoverLabel) hoverLabel.style.display = "";
    if (progressBar) progressBar.style.display = "";

    video.play();
  };
}

