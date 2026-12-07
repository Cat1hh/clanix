    const handle = "@kodasj";
    const copyLabel = document.getElementById("copyLabel");
    let copyTimer;

    async function copyHandle() {
      let copied = false;

      try {
        await navigator.clipboard.writeText(handle);
        copied = true;
      } catch {
        const field = document.createElement("textarea");
        field.value = handle;
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        copied = document.execCommand("copy");
        field.remove();
      }

      copyLabel.textContent = copied ? "Copiado!" : "Nao foi possivel copiar";
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyLabel.textContent = "Copiar @kodasj";
      }, 2500);
    }

    document.querySelectorAll("[data-copy]").forEach(button => {
      button.addEventListener("click", () => {
        copyHandle();
        if (button.classList.contains("copy-trigger") && button !== document.getElementById("copyBtn")) {
          document.getElementById("contato").scrollIntoView({ behavior: "smooth" });
        }
      });
    });