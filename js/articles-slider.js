const sliderWrapper = document.querySelector(".article-slider-wrapper");
const prevButton = document.querySelector("#btn-prev-article");
const nextButton = document.querySelector("#btn-next-article");

function updateArticleButtons() {
  if (!sliderWrapper || !prevButton || !nextButton) {
    return;
  }

  const maxScrollLeft = sliderWrapper.scrollWidth - sliderWrapper.clientWidth;
  prevButton.disabled = sliderWrapper.scrollLeft <= 4;
  nextButton.disabled = sliderWrapper.scrollLeft >= maxScrollLeft - 4;
}

function scrollArticles(direction) {
  if (!sliderWrapper) {
    return;
  }

  sliderWrapper.scrollBy({
    left: direction * Math.max(280, sliderWrapper.clientWidth * 0.8),
    behavior: "smooth",
  });
}

if (sliderWrapper && prevButton && nextButton) {
  prevButton.addEventListener("click", () => scrollArticles(-1));
  nextButton.addEventListener("click", () => scrollArticles(1));
  sliderWrapper.addEventListener("scroll", updateArticleButtons);
  window.addEventListener("resize", updateArticleButtons);
  updateArticleButtons();
}
