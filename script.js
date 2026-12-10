const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const formData = new FormData(form);
  const subject = `Project enquiry from ${formData.get("name")}`;
  const body = [
    `Name: ${formData.get("name")}`,
    `Email: ${formData.get("email")}`,
    `Service: ${formData.get("service")}`,
    "",
    String(formData.get("message")),
  ].join("\n");
  const mailto = `mailto:anishanaeem56@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailto;
});

const portfolioFilters = document.querySelector(".portfolio-filters");
if (portfolioFilters) {
  const filterButtons = Array.from(portfolioFilters.querySelectorAll("button[data-filter]"));
  const portfolioCards = Array.from(document.querySelectorAll(".project-card[data-categories]"));
  const filterStatus = document.querySelector("#portfolio-filter-status");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedFilter = button.dataset.filter;
      let visibleCount = 0;

      portfolioCards.forEach((card) => {
        const categories = card.dataset.categories.split(/\\s+/);
        const isVisible = selectedFilter === "all" || categories.includes(selectedFilter);
        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
      });

      filterButtons.forEach((filterButton) => {
        const isSelected = filterButton === button;
        filterButton.setAttribute("aria-pressed", String(isSelected));
        filterButton.querySelector("[data-filter-check]").hidden = !isSelected;
      });

      filterStatus.textContent = `Showing ${visibleCount} ${visibleCount === 1 ? "project" : "projects"}.`;
    });
  });
}
