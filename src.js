document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const btnPrev = document.getElementById("lightbox-prev");
  const btnNext = document.getElementById("lightbox-next");
  const btnClose = document.getElementById("lightbox-close");

  if (!dialog || !lbImg) return;

  function getFicheImages() {
    const main = document.querySelector("main.page-atelier") || document.body;

    // Grande photo de la fiche (hors carte "Un autre atelier")
    const heroImgs = Array.from(
      main.querySelectorAll(".vignette__image, ul > article > img")
    ).filter((img) => !img.closest(".carte, .card"));

    // Photos de la galerie "En images"
    const galleryImgs = Array.from(main.querySelectorAll(".galerie__image"));
    if (galleryImgs.length === 0) {
      const headings = Array.from(main.querySelectorAll("h2"));
      const enImagesHeading = headings.find((h) =>
        h.textContent.trim().toLowerCase().includes("en images")
      );
      if (enImagesHeading) {
        let el = enImagesHeading.nextElementSibling;
        while (el && el.tagName !== "H2" && !el.classList.contains("card") && !el.querySelector(".card")) {
          el.querySelectorAll("img").forEach((img) => galleryImgs.push(img));
          el = el.nextElementSibling;
        }
      }
    }

    return Array.from(new Set([...heroImgs, ...galleryImgs]));
  }

  const images = getFicheImages();
  let currentIndex = 0;
  let scrollPosition = 0;

  function getCaptionText(img) {
    const figure = img.closest("figure");
    if (figure) {
      const figcaption = figure.querySelector("figcaption");
      if (figcaption && figcaption.textContent.trim()) {
        return figcaption.textContent.trim();
      }
    }

    const article = img.closest("article");
    if (article) {
      const p = article.querySelector("p");
      if (p && p.textContent.trim()) {
        return p.textContent.trim();
      }
    }

    return "";
  }

  function renderPhoto(index) {
    if (images.length === 0) return;
    currentIndex = (index + images.length) % images.length;
    const sourceImg = images[currentIndex];

    const src = sourceImg.getAttribute("src") || sourceImg.currentSrc || sourceImg.src;
    lbImg.removeAttribute("loading");
    lbImg.src = src;
    lbImg.alt = sourceImg.alt || "";

    if (lbCaption) {
      const caption = getCaptionText(sourceImg);
      lbCaption.textContent = caption;
      lbCaption.hidden = caption === "";
    }

    if (lbCounter) {
      lbCounter.textContent = `${currentIndex + 1} / ${images.length}`;
    }
  }

  function openLightbox(index) {
    scrollPosition = window.scrollY;
    renderPhoto(index);
    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function closeLightbox() {
    if (dialog.open) {
      dialog.close();
    }
    window.scrollTo({ top: scrollPosition, behavior: "instant" });
  }

  images.forEach((img, index) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", (event) => {
      event.preventDefault();
      openLightbox(index);
    });
  });

  if (btnPrev) btnPrev.addEventListener("click", () => renderPhoto(currentIndex - 1));
  if (btnNext) btnNext.addEventListener("click", () => renderPhoto(currentIndex + 1));
  if (btnClose) btnClose.addEventListener("click", closeLightbox);

  dialog.addEventListener("close", () => {
    window.scrollTo({ top: scrollPosition, behavior: "instant" });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeLightbox();
    }
  });
});