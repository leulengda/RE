// Mobile Menu
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.onclick = () => {
  navbar.classList.toggle("active");
};

// CV Modals
const cvBtns = document.querySelectorAll(".trigger-cv");
const cvModal = document.getElementById("cv-modal");
const closeCvBtn = document.querySelector(".close-cv");

if (cvBtns && cvModal && closeCvBtn) {
  cvBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      cvModal.classList.add("show");
    });
  });
  closeCvBtn.addEventListener("click", () => {
    cvModal.classList.remove("show");
  });
}

// Testimonial Modal
const tModal = document.getElementById("t-modal");
const openTBtn = document.getElementById("openModalBtn");
const closeTBtn = document.querySelector(".close-t");
const submitTBtn = document.getElementById("submit-t");
const tList = document.getElementById("testimonialList");

if (openTBtn) {
  openTBtn.addEventListener("click", () => {
    tModal.classList.add("show");
  });
}

if (closeTBtn) {
  closeTBtn.addEventListener("click", () => {
    tModal.classList.remove("show");
  });
}

if (submitTBtn) {
  submitTBtn.addEventListener("click", () => {
    const name = document.getElementById("m-name").value;
    const role = document.getElementById("m-role").value;
    const msg = document.getElementById("m-msg").value;
    const rating = document.getElementById("m-rating").value;

    if (name && msg) {
      const card = document.createElement("div");
      card.classList.add("t-card");
      card.innerHTML = `
              <div class="quote-icon">❝</div>
              <p class="t-text">${msg}</p>
              <div class="stars">${"⭐".repeat(rating)}</div>
              <div class="t-user">
                  <div class="t-avatar">${name.charAt(0)}</div>
                  <div>
                      <h4>${name}</h4>
                      <span>${role}</span>
                  </div>
              </div>
          `;
      tList.prepend(card);
      tModal.classList.remove("show");
      document.getElementById("m-name").value = "";
      document.getElementById("m-msg").value = "";
    } else {
      alert("Please enter Name and Message");
    }
  });
}

// Contact Toggle
const btnMsg = document.getElementById("btn-msg");
const btnSupport = document.getElementById("btn-support");
const contactBox = document.getElementById("contact-box");
const qrBox = document.getElementById("qr-box");

if (btnMsg && btnSupport) {
  btnMsg.addEventListener("click", () => {
    btnMsg.classList.add("active");
    btnSupport.classList.remove("active");
    contactBox.classList.remove("hidden");
    qrBox.classList.add("hidden");
  });

  btnSupport.addEventListener("click", () => {
    btnSupport.classList.add("active");
    btnMsg.classList.remove("active");
    qrBox.classList.remove("hidden");
    contactBox.classList.add("hidden");
  });
}

// Close modal on outside click
window.onclick = (e) => {
  if (e.target == cvModal) cvModal.classList.remove("show");
  if (e.target == tModal) tModal.classList.remove("show");
};

/* ===== SECTION FADE-IN ANIMATION (UPDATED) ===== */
document.addEventListener("DOMContentLoaded", () => {
  // Select all sections (Home, About, Projects, etc.)
  const sections = document.querySelectorAll("section");

  const revealSection = () => {
    const triggerBottom = (window.innerHeight / 5) * 4; // Trigger point

    sections.forEach((section) => {
      const sectionTop = section.getBoundingClientRect().top;

      // If the section top is within the view window
      if (sectionTop < triggerBottom) {
        section.classList.add("reveal");
      } else {
        // Remove class to repeat animation when scrolling up/down
        // Remove this 'else' block if you only want it to happen once
        section.classList.remove("reveal");
      }
    });
  };

  // Run on scroll
  window.addEventListener("scroll", revealSection);

  // Run on load to show the Hero section immediately
  revealSection();
});
