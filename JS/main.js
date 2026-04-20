let cards = document.querySelectorAll(".card");
let hero = document.querySelector(".hero");
let bigImage = document.querySelector("#bigImage");
let closeBtn = document.querySelector(".close");
let nextBtn = document.querySelector(".next");
let prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// فتح الصورة عند الضغط على الكارد
cards.forEach((card, index) => {
    card.addEventListener("click", () => {
        currentIndex = index;
        bigImage.src = card.getAttribute("data-img");
        hero.style.display = "flex";
    });
});

// إغلاق المودال
closeBtn.addEventListener("click", () => {
    hero.style.display = "none";
});

// إغلاق عند الضغط خارج الصورة
hero.addEventListener("click", (e) => {
    if (e.target === hero) {
        hero.style.display = "none";
    }
});

// السهم التالي
nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex + 1) % cards.length;
    bigImage.src = cards[currentIndex].getAttribute("data-img");
});

// السهم السابق
prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    bigImage.src = cards[currentIndex].getAttribute("data-img");
});