const menuButton = document.querySelector(".menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuButton && navbar) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation menu" : "Close navigation menu",
    );
    navbar.classList.toggle("menu-open", !isOpen);
  });

  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("menu-open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("active"));
}

const profilePhoto = document.querySelector(".profile-pic");
if (profilePhoto) {
  profilePhoto.addEventListener(
    "error",
    () => {
      profilePhoto.hidden = true;
      profilePhoto
        .closest(".about-img-wrapper")
        ?.classList.add("profile-fallback");
    },
    { once: true },
  );
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const typingTarget = document.querySelector(".hero-content p");
const fullSubtitle =
  "Trained Java Full Stack Developer | Bridging Backend Logic with Frontend Creativity";
if (
  typingTarget &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  typingTarget.textContent = "";
  let index = 0;
  const typeNext = () => {
    if (index < fullSubtitle.length) {
      typingTarget.textContent += fullSubtitle[index++];
      window.setTimeout(typeNext, 32);
    }
  };
  window.setTimeout(typeNext, 300);
}
