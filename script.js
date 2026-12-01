const portfolioEmail = "kawes4186@gmail.com";

const yearElements = document.querySelectorAll("[data-year]");
yearElements.forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const themeToggle = document.querySelector(".theme-toggle");
const themeMeta = document.querySelector('meta[name="theme-color"]');

function setTheme(theme) {
  const isDark = theme === "dark";
  document.body.dataset.theme = isDark ? "dark" : "light";

  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute("aria-label", isDark ? "Ir para o modo claro" : "Ir para o modo escuro");
    themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    themeToggle.querySelector(".theme-label").textContent = isDark ? "IR PARA MODO CLARO" : "IR PARA MODO ESCURO";
  }

  if (themeMeta) {
    themeMeta.content = isDark ? "#101210" : "#f5f3eb";
  }
}

function loadSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme") === "dark" ? "dark" : "light";
  } catch (error) {
    console.warn("Não foi possível ler a preferência de tema salva.", error);
    return "light";
  }
}

function saveTheme(theme) {
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    console.warn("Não foi possível salvar a preferência de tema.", error);
  }
}

setTheme(loadSavedTheme());

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    saveTheme(nextTheme);
  });
}

window.addEventListener("storage", (event) => {
  if (event.key === "portfolio-theme") {
    setTheme(event.newValue === "dark" ? "dark" : "light");
  }
});

window.addEventListener("pageshow", () => {
  setTheme(loadSavedTheme());
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-link").forEach((link) => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("is-current");
    link.setAttribute("aria-current", "page");
  }
});

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    menuButton.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
    mainNav.classList.toggle("is-open", !isExpanded);
    document.body.classList.toggle("menu-open", !isExpanded);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      mainNav.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const projectCards = document.querySelectorAll(".portfolio-card[data-category]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });

    projectCards.forEach((card) => {
      card.hidden = selectedFilter !== "todos" && card.dataset.category !== selectedFilter;
    });
  });
});

const contactForm = document.querySelector("[data-contact-form]");

if (contactForm) {
  const formStatus = contactForm.querySelector("[data-form-status]");

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity()) {
      return;
    }

    if (portfolioEmail === "seuemail@exemplo.com") {
      formStatus.textContent = "Antes de enviar, substitua seuemail@exemplo.com no início de script.js pelo seu endereço de e-mail.";
      return;
    }

    const formData = new FormData(contactForm);
    const name = String(formData.get("name")).trim();
    const senderEmail = String(formData.get("email")).trim();
    const subject = String(formData.get("subject")).trim() || "Contato pelo portfólio";
    const message = String(formData.get("message")).trim();
    const body = `Olá! Meu nome é ${name} (${senderEmail}).\n\n${message}`;
    const mailto = `mailto:${portfolioEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    formStatus.textContent = "Seu aplicativo de e-mail foi solicitado. Revise os dados e envie a mensagem por lá.";
  });
}

document.querySelectorAll("[data-placeholder-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
  });
});
