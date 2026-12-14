/**
 * smart-spaces.js
 * Powers the Smart Spaces inquiry modal dialog and email/clipboard lead submission.
 */
(() => {
  // Reference to the <dialog id="inquiry"> modal element
  const d = document.getElementById("inquiry");

  // Open the inquiry modal when any element with [data-space] is clicked,
  // pre-filling the hidden/visible space input and updating the ARIA label.
  document.querySelectorAll("[data-space]").forEach((b) =>
    b.addEventListener("click", () => {
      const spaceName = b.dataset.space || "Smart Spaces";
      document.getElementById("space").value = spaceName;
      d.setAttribute("aria-label", "Inquiry for " + spaceName);
      d.showModal();
    }),
  );

  // Close the modal when the close button is clicked
  d.querySelector(".close").addEventListener("click", () => d.close());

  // Close the modal if the user clicks on the backdrop outside the dialog content
  d.addEventListener("click", (e) => {
    if (e.target === d) d.close();
  });

  // Stores the most recently formatted inquiry text for the Copy button
  let lastBody = "";
  const copyBtn = document.getElementById("lead-copy");
  const feedback = document.getElementById("lead-feedback");

  // Handle inquiry form submission: format form fields, reveal the Copy button,
  // show user instructions, and launch the user's default email client via mailto:.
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

  // Allow the user to copy the formatted inquiry text to their clipboard as a fallback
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
