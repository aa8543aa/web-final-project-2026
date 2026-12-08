const navigation = new Swiper('.product-swiper', {
    slidesPerView: 3.5,
    spaceBetween: 24,


    navigation: {
        prevEl: '.swiper-button-prev',
        nextEl: '.swiper-button-next',
    },

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },

});
