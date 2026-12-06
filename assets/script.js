
document.addEventListener("DOMContentLoaded", function () {
  const $ = (id) => document.getElementById(id);

  // Footer year
  if ($("year")) {
    $("year").textContent = new Date().getFullYear();
  }

  // Word Counter
  const wordInput = $("wordInput");

  if (wordInput) {
    wordInput.addEventListener("input", function () {
      const text = wordInput.value.trim();
      const words = text ? text.split(/\s+/u).length : 0;

      $("wordCount").textContent = words;
      $("charCount").textContent = wordInput.value.length;
      $("readTime").textContent =
        words === 0 ? 0 : Math.ceil(words / 200);
    });
  }

  // Percentage Calculator
  if ($("calcPercent")) {
    $("calcPercent").addEventListener("click", function () {
      const percentage = Number($("percent").value);
      const number = Number($("whole").value);

      if ($("percent").value === "" || $("whole").value === "") {
        $("percentResult").textContent = "Enter both numbers.";
        return;
      }

      const answer = (percentage / 100) * number;
      $("percentResult").textContent =
        percentage + "% of " + number + " = " + answer;
    });
  }

  // Text Case Converter
  if ($("upperBtn")) {
    $("upperBtn").addEventListener("click", function () {
      $("caseInput").value = $("caseInput").value.toUpperCase();
      $("copyStatus").textContent = "Converted to UPPERCASE!";
    });
  }

  if ($("lowerBtn")) {
    $("lowerBtn").addEventListener("click", function () {
      $("caseInput").value = $("caseInput").value.toLowerCase();
      $("copyStatus").textContent = "Converted to lowercase!";
    });
  }

  if ($("copyCase")) {
    $("copyCase").addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText($("caseInput").value);
        $("copyStatus").textContent = "Copied successfully!";
      } catch (error) {
        $("copyStatus").textContent = "Please copy the text manually.";
      }
    });
  }

  // Telugu / English language switch
  let telugu = false;

  if ($("languageToggle")) {
    $("languageToggle").addEventListener("click", function () {
      telugu = !telugu;

      document.querySelectorAll("[data-en][data-te]").forEach((element) => {
        element.innerHTML = telugu
          ? element.dataset.te
          : element.dataset.en;
      });

      $("languageToggle").textContent = telugu ? "English" : "తెలుగు";
    });
  }
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
                                         }

  // Copy programming examples
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async function () {
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent = "Copied!";
      } catch (error) {
        button.textContent = "Copy manually";
      }
    });
  });

  console.log("BSNP Tech tools initialized!");
});


// QR Code Generator

document.addEventListener("DOMContentLoaded", function () {
  const qrInput = document.getElementById("qrInput");
  const generateQR = document.getElementById("generateQR");
  const qrResult = document.getElementById("qrResult");
  const downloadQR = document.getElementById("downloadQR");

  if (!qrInput || !generateQR || !qrResult || !downloadQR) return;

  generateQR.addEventListener("click", function () {
    const value = qrInput.value.trim();

    if (!value) {
      qrResult.textContent = "Please enter text or a URL.";
      downloadQR.hidden = true;
      return;
    }

    if (typeof QRCode === "undefined") {
      qrResult.textContent = "QR library not loaded. Refresh and try again.";
      downloadQR.hidden = true;
      return;
    }

    qrResult.innerHTML = "";

    new QRCode(qrResult, {
      text: value,
      width: 200,
      height: 200,
      correctLevel: QRCode.CorrectLevel.H
    });

    downloadQR.hidden = false;
  });

  downloadQR.addEventListener("click", function () {
    const canvas = qrResult.querySelector("canvas");
    const img = qrResult.querySelector("img");
    const url = canvas ? canvas.toDataURL("image/png") : img ? img.src : null;

    if (!url) return;

    const link = document.createElement("a");
    link.href = url;
    link.download = "bsnp-tech-qr.png";
    link.click();
  });
});
