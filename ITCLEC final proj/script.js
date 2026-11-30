// ===== Mobile menu =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});

navLinks.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);

// ===== Typing effect (edit the roles to match you) =====
const roles = ["first-year student", "C# learner", "web design beginner", "future developer"];
const typedEl = document.getElementById("typed");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typedEl.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) {
    charIndex++;
    setTimeout(type, 90);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1400);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 45);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 300);
  }
}

if (reduceMotion) {
  typedEl.textContent = roles[0];
} else {
  type();
}

// ===== Avatar fallback (shows initials if the photo is missing) =====
const avatar = document.getElementById("avatar");
const avatarFallback = document.getElementById("avatarFallback");

function showFallback() {
  avatar.hidden = true;
  avatarFallback.hidden = false;
}
avatar.addEventListener("error", showFallback);
if (avatar.complete && avatar.naturalWidth === 0) showFallback();

// ===== Highlight current section in the nav =====
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navAnchors.forEach((a) =>
          a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
        );
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => sectionObserver.observe(s));

// ===== Animate skill bars when they scroll into view =====
const skillObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const level = entry.target.dataset.level;
        entry.target.querySelector(".fill").style.width = level + "%";
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 }
);
document.querySelectorAll(".skill").forEach((s) => skillObserver.observe(s));

// ===== Contact form validation =====
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");

function setError(id, message) {
  document.getElementById(id + "Error").textContent = message;
  document.getElementById(id).classList.toggle("invalid", Boolean(message));
  return !message;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const valid = [
    setError("name", name ? "" : "Please enter your name."),
    setError("email", emailOk ? "" : "Please enter a valid email address."),
    setError("message", message.length >= 10 ? "" : "Please write at least 10 characters."),
  ].every(Boolean);

  if (!valid) {
    statusEl.textContent = "";
    return;
  }

  // Opens the visitor's email app with the message filled in.
  // Replace the address below with your own email.
  const subject = encodeURIComponent("Message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:your.email@example.com?subject=" + subject + "&body=" + body;

  statusEl.textContent = "Thanks, " + name + "! Your email app should open now.";
  form.reset();
});

// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();
