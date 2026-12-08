document.addEventListener("DOMContentLoaded", () => {
  // 1. Керування спадним меню справа згори
  const dropdown = document.querySelector(".dropdown");
  const toggleBtn = document.querySelector(".dropdown-toggle");

  if (dropdown && toggleBtn) {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Динамічні поля форми реєстрації (application.html)
  const roleSelect = document.getElementById("user-role");
  const roleBlocks = document.querySelectorAll("[data-role-block]");
  const registrationForm = document.getElementById("registration-form");
  const formStatus = document.getElementById("form-status");

  function updateRoleFields() {
    if (!roleSelect || !roleBlocks.length) return;
    const selectedRole = roleSelect.value;

    roleBlocks.forEach((block) => {
      const isMatch = block.getAttribute("data-role-block") === selectedRole;
      block.hidden = !isMatch;

      // Керуємо обов'язковістю полів, щоб приховані поля не блокували відправку форми
      const inputs = block.querySelectorAll("input, select, textarea");
      inputs.forEach((field) => {
        if (field.hasAttribute("data-required-when-visible")) {
          field.required = isMatch;
        }
      });
    });
  }

  if (roleSelect) {
    updateRoleFields();
    roleSelect.addEventListener("change", updateRoleFields);
  }

  if (registrationForm && formStatus) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const fullName = document.getElementById("user-name")?.value.trim() || "Користувач";
      formStatus.textContent = `Дякуємо, ${fullName}! Реєстраційну анкету сформовано для подальшої обробки на платформі CampBase.`;
    });
  }
});