document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation
  const menuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // Portfolio filtering
  const filterButtons = document.querySelectorAll(".portfolio-filter");
  const portfolioItems = document.querySelectorAll(".portfolio-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("bg-primary", "text-on-primary");
        btn.classList.add(
          "bg-surface",
          "border",
          "border-outline-variant",
          "text-on-surface"
        );
      });

      button.classList.remove(
        "bg-surface",
        "border",
        "border-outline-variant",
        "text-on-surface"
      );
      button.classList.add("bg-primary", "text-on-primary");

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;
        item.classList.toggle(
          "hidden",
          selected !== "all" && category !== selected
        );
      });
    });
  });

  // Contact form validation
  const form = document.getElementById("contact-form");
  const formMessage = document.getElementById("form-message");

  if (form && formMessage) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name");
      const email = document.getElementById("email");
      const subject = document.getElementById("subject");
      const message = document.getElementById("message");

      [name, email, subject, message].forEach((field) => {
        field.classList.remove("border-red-500", "border-green-500");
      });

      let valid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name.value.trim()) {
        name.classList.add("border-red-500");
        valid = false;
      }

      if (!emailPattern.test(email.value.trim())) {
        email.classList.add("border-red-500");
        valid = false;
      }

      if (!subject.value.trim()) {
        subject.classList.add("border-red-500");
        valid = false;
      }

      if (!message.value.trim()) {
        message.classList.add("border-red-500");
        valid = false;
      }

      formMessage.classList.remove("hidden", "text-red-600", "text-green-600");

      if (!valid) {
        formMessage.textContent = "Please complete all fields with valid information.";
        formMessage.classList.add("text-red-600");
        return;
      }

      [name, email, subject, message].forEach((field) => {
        field.classList.add("border-green-500");
      });

      formMessage.textContent = "Your message has been sent successfully!";
      formMessage.classList.add("text-green-600");
      form.reset();
    });
  }
});