const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', () => {
    let isDark = body.classList.toggle('dark');
    
    themeBtn.innerText = isDark ? '☀' : '☾';
});

const hamburger = document.querySelector('.hamburger');
const menu = document.querySelector('.menu');

hamburger.addEventListener('click', () => {
    menu.classList.toggle('open');
});
