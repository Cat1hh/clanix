    const menuButton = document.getElementById("menuBtn");
    const mobileMenu = document.getElementById("mobileMenu");

    function setMenuOpen(open) {
      mobileMenu.hidden = !open;
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
      menuButton.classList.toggle("is-open", open);
    }

    menuButton.addEventListener("click", () => {
      setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.addEventListener("click", () => setMenuOpen(false));

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    });