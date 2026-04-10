const slider = document.querySelector(".product-grid");

document.querySelector(".product-next").addEventListener("click", () => {
  slider.scrollBy({
    left: 250,
    behavior: "smooth"
  });
});

document.querySelector(".product-prev").addEventListener("click", () => {
  slider.scrollBy({
    left: -250,
    behavior: "smooth"
  });
});
document.addEventListener("DOMContentLoaded", function () {

  const slides = document.querySelector(".slides");
  const nextBtn = document.querySelector(".candle-next");
  const prevBtn = document.querySelector(".candle-prev");

  let index = 0;
  const totalSlides = document.querySelectorAll(".slide").length;

  nextBtn.addEventListener("click", function () {
    index++;
    if (index >= totalSlides) index = 0;

    slides.style.transform = `translateX(-${index * 25}%)`;
  });

  prevBtn.addEventListener("click", function () {
    index--;
    if (index < 0) index = totalSlides - 1;

    slides.style.transform = `translateX(-${index * 25}%)`;
  });

});
console.log("JS Connected");