// The phone menu, used on every page

function setupMenu() {
  const button = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".main-nav");

  button.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    button.textContent = isOpen ? "Close" : "Menu";
    button.setAttribute("aria-expanded", isOpen);
  });
}

setupMenu();
