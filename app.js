const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

themeToggleBtn.addEventListener('click', () => {
    // Body তে ডার্ক মোড ক্লাস টগল করবে
    document.body.classList.toggle('dark-mode');
    
    // আইকন চেঞ্জ করার লজিক
    if (document.body.classList.contains('dark-mode')) {
        // ডার্ক মোড অন হলে সূর্যের আইকন হবে
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        // লাইট মোডে আবার চাঁদের আইকন আসবে
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// প্রজেক্ট স্লাইডার স্ক্রিপ্ট
const slider = document.getElementById("projects-slider");
const prevButton = document.getElementById("slide-arrow-prev");
const nextButton = document.getElementById("slide-arrow-next");

// ডানে ক্লিক করলে স্লাইড হবে
nextButton.addEventListener("click", () => {
    const cardWidth = slider.querySelector(".project-card").clientWidth + 30; // কার্ডের সাইজ + গ্যাপ
    slider.scrollLeft += cardWidth;
});

// বামে ক্লিক করলে স্লাইড হবে
prevButton.addEventListener("click", () => {
    const cardWidth = slider.querySelector(".project-card").clientWidth + 30;
    slider.scrollLeft -= cardWidth;
});