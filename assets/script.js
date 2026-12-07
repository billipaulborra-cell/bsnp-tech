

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

// Free Text Summarizer

// Free Text Summarizer
const summaryInput = document.getElementById("summaryInput");
const summaryLength = document.getElementById("summaryLength");
const summarizeBtn = document.getElementById("summarizeBtn");
const summaryResult = document.getElementById("summaryResult");
const copySummary = document.getElementById("copySummary");

let summaryText = "";

if (summaryInput && summarizeBtn && summaryResult && summaryLength && copySummary) {

  summarizeBtn.addEventListener("click", function () {
    const text = summaryInput.value.trim();

    if (!text) {
      summaryResult.textContent = "Please paste some text first.";
      return;
    }

    const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [];

    if (sentences.length < 2) {
      summaryResult.textContent = "Please enter at least two sentences.";
      return;
    }

    const words = text.toLowerCase().match(/\b[a-z0-9]+\b/g) || [];
    const frequency = {};

    words.forEach(word => {
      if (word.length > 3) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });

    const scored = sentences.map((sentence, index) => {
      const sentenceWords = sentence.toLowerCase().match(/\b[a-z0-9]+\b/g) || [];
      const score = sentenceWords.reduce(
        (total, word) => total + (frequency[word] || 0), 0
      );

      return { sentence: sentence.trim(), index, score };
    });

    const ratios = { short: 0.25, medium: 0.45, long: 0.65 };
    const count = Math.max(
      1,
      Math.ceil(sentences.length * ratios[summaryLength.value])
    );

    summaryText = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, count)
      .sort((a, b) => a.index - b.index)
      .map(item => item.sentence)
      .join(" ");

    summaryResult.textContent = summaryText;
  });

  copySummary.addEventListener("click", async function () {
    if (!summaryText) {
      summaryResult.textContent = "Generate a summary first.";
      return;
    }

    try {
      await navigator.clipboard.writeText(summaryText);
      copySummary.textContent = "Copied!";
    } catch (error) {
      summaryResult.textContent = summaryText + " (Copy manually.)";
    }
  });
}

// BSNP Tech HTML/CSS Playground

document.addEventListener("DOMContentLoaded", function () {
  const htmlEditor = document.getElementById("htmlEditor");
  const cssEditor = document.getElementById("cssEditor");
  const runPlayground = document.getElementById("runPlayground");
  const resetPlayground = document.getElementById("resetPlayground");
  const playgroundPreview = document.getElementById("playgroundPreview");

  if (!htmlEditor || !cssEditor || !runPlayground ||
      !resetPlayground || !playgroundPreview) {
    return;
  }

  const defaultHTML = htmlEditor.value;
  const defaultCSS = cssEditor.value;

  function runCode() {
    const html = htmlEditor.value;
    const css = cssEditor.value;

    playgroundPreview.srcdoc =
      "<!DOCTYPE html><html><head>" +
      '<meta name="viewport" content="width=device-width, initial-scale=1">' +
      "<style>" + css + "</style></head><body>" +
      html +
      "</body></html>";
  }

  runPlayground.addEventListener("click", runCode);

  resetPlayground.addEventListener("click", function () {
    htmlEditor.value = defaultHTML;
    cssEditor.value = defaultCSS;
    runCode();
  });

  runCode();
});

