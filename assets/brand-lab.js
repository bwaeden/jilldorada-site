(() => {
  const templates = {
    supported: '<span aria-hidden="true"><span>B</span><span>R</span><span class="support-a">A</span><span>E</span><span>S</span><span>W</span><span>I</span><span>M</span></span>',
    angle: '<span aria-hidden="true"><span>B</span><span class="angle-letter">R</span><span class="angle-letter">A</span><span>E</span><span>S</span><span class="angle-letter">W</span><span>I</span><span class="angle-letter">M</span></span>',
    link: '<span aria-hidden="true"><span>br</span><span class="linked-ae"><span>a</span><span>e</span></span><span>swim</span></span>',
    volume: '<span aria-hidden="true"><span class="volume-letter volume-b">B</span><span class="volume-letter volume-r">R</span><span class="volume-letter volume-a">A</span><span class="volume-letter volume-e">E</span><span class="volume-letter volume-s">S</span><span class="volume-letter volume-w">W</span><span class="volume-letter volume-i">I</span><span class="volume-letter volume-m">M</span></span>'
  };

  const names = {
    supported: "Supported Grotesk / The Curve",
    angle: "One-Angle Structure / The Cut",
    link: "The Brae Link / The Link",
    volume: "Equal Volume / The Shift"
  };

  const iconLetters = {
    supported: "B",
    angle: "B",
    link: "b",
    volume: "B"
  };

  const featuredStage = document.querySelector("[data-featured-stage]");
  const paletteButtons = document.querySelectorAll("button[data-palette]");

  paletteButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!featuredStage) return;
      const palette = button.dataset.palette;
      featuredStage.dataset.palette = palette;
      paletteButtons.forEach((item) => {
        item.setAttribute("aria-pressed", String(item === button));
      });
    });
  });

  const applicationSection = document.querySelector(".applications");
  const conceptButtons = document.querySelectorAll("button[data-concept]");
  const liveMarks = document.querySelectorAll("[data-live-mark]");
  const liveIcons = document.querySelectorAll("[data-live-icon]");
  const selectionStatus = document.querySelector("[data-selection-status]");

  const applyConcept = (concept) => {
    if (!templates[concept]) return;

    liveMarks.forEach((mark) => {
      mark.className = `mark mark--${concept}`;
      mark.innerHTML = templates[concept];
    });

    liveIcons.forEach((icon) => {
      icon.dataset.concept = concept;
      icon.textContent = iconLetters[concept];
    });

    conceptButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.concept === concept));
    });

    if (selectionStatus) selectionStatus.textContent = `Showing ${names[concept]}`;

    if (applicationSection) {
      applicationSection.classList.remove("is-switching");
      window.requestAnimationFrame(() => {
        applicationSection.classList.add("is-switching");
      });
      window.setTimeout(() => {
        applicationSection.classList.remove("is-switching");
      }, 300);
    }
  };

  conceptButtons.forEach((button) => {
    button.addEventListener("click", () => applyConcept(button.dataset.concept));
  });
})();
