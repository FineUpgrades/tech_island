(() => {
  const d = document.getElementById("inquiry");
  document.querySelectorAll("[data-space]").forEach((b) =>
    b.addEventListener("click", () => {
      const spaceName = b.dataset.space || "Smart Spaces";
      document.getElementById("space").value = spaceName;
      d.setAttribute("aria-label", "Inquiry for " + spaceName);
      d.showModal();
    }),
  );
  d.querySelector(".close").addEventListener("click", () => d.close());
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });
  let lastBody = "";
  const copyBtn = document.getElementById("lead-copy");
  const feedback = document.getElementById("lead-feedback");

  document.getElementById("lead").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    lastBody = [...f.entries()].map(([k, v]) => k + ": " + v).join("\n");
    if (copyBtn) copyBtn.hidden = false;
    if (feedback) {
      feedback.textContent =
        "Your email application should open a draft. If it doesn't open, use Copy inquiry details and send it to info@lifesmartph.com.";
    }
    window.location.href =
      "mailto:info@lifesmartph.com?subject=" +
      encodeURIComponent("Techisland Smart Spaces Inquiry: " + f.get("space")) +
      "&body=" +
      encodeURIComponent(lastBody);
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      if (!lastBody) return;
      try {
        await navigator.clipboard.writeText(lastBody);
        if (feedback) {
          feedback.textContent =
            "Inquiry copied. Paste into an email to info@lifesmartph.com.";
        }
      } catch {
        if (feedback) {
          feedback.textContent =
            "Copy unavailable. Please use the prepared email draft.";
        }
      }
    });
  }
})();
