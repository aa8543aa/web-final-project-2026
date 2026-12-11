new Swiper('.product-swiper', {
    slidesPerView: 1.2,
    spaceBetween: 16,
    navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
    breakpoints: {
        768: { slidesPerView: 2.2, spaceBetween: 20 },
        1024: { slidesPerView: 3.5, spaceBetween: 24 },
    },
});
