document.addEventListener("DOMContentLoaded", () => {
    const carouselInner = document.getElementById("carousel-inner");
    const slides = carouselInner.children;
    const dots = document.querySelectorAll(".carousel-dot");
    let currentIndex = 0;
    const totalSlides = slides.length;
    let autoSlide;

    const displaySection = document.getElementById('profile-display-section');
    const displayImg = document.getElementById('display-img');
    const displayName = document.getElementById('display-name');
    const displayRole = document.getElementById('display-role');
    const displayBirth = document.getElementById('display-birth');
    const displayHeight = document.getElementById('display-height');
    const displayBlood = document.getElementById('display-blood');
    const displayFact = document.getElementById('display-fact');

    function goToSlide(index){
        currentIndex = index;
        carouselInner.style.transform = `translateX(-${currentIndex * 100}%)`;
        dots.forEach((dot, i) => {
            if(i === currentIndex){
                dot.classList.remove("bg-white/40");
                dot.classList.add("bg-red-500", "scale-125");
            } else {
                dot.classList.remove("bg-red-500", "scale-125");
                dot.classList.add("bg-white/40");
            }
        });
    }

    function nextSlide(){
        currentIndex++;
        if(currentIndex >= totalSlides){
            currentIndex = 0;
        }
        goToSlide(currentIndex);
    }

    function prevSlide(){
        currentIndex--;
        if(currentIndex < 0){
            currentIndex = totalSlides - 1;
        }
        goToSlide(currentIndex);
    }

    function startSlide(){
        autoSlide = setInterval(nextSlide, 4000);
    }

    function stopSlide(){
        clearInterval(autoSlide);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
            stopSlide();
            startSlide();
        });
    });

    carouselInner.addEventListener("mouseenter", () => {
        stopSlide();
    });

    carouselInner.addEventListener("mouseleave", () => {
        startSlide();
    });

    document.addEventListener("keydown", (e) => {
        if(e.key === "ArrowRight"){
            nextSlide();
        }
        if(e.key === "ArrowLeft"){
            prevSlide();
        }
    });

    let startX = 0;
    carouselInner.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    });

    carouselInner.addEventListener("touchend", (e) => {
        let endX = e.changedTouches[0].clientX;
        if(startX - endX > 50){
            nextSlide();
        }
        if(endX - startX > 50){
            prevSlide();
        }
    });

    document.querySelectorAll('.btn-select-member').forEach(button => {
        button.addEventListener('click', () => {
            displaySection.classList.remove('hidden');
            displayImg.src = button.getAttribute('data-img');
            displayName.textContent = button.getAttribute('data-name');
            displayRole.textContent = button.getAttribute('data-role');
            displayBirth.textContent = button.getAttribute('data-birth');
            displayHeight.textContent = button.getAttribute('data-height');
            displayBlood.textContent = button.getAttribute('data-blood');
            displayFact.textContent = button.getAttribute('data-fact');

            setTimeout(() => {
                displaySection.classList.remove('opacity-0');
                displaySection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 50);
        });
    });

    goToSlide(0);
    startSlide();
});