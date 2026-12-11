const form = document.querySelector('.contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const modal = document.querySelector('.modal');
const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(input, isValid, message) {
    const field = input.parentElement;
    field.classList.toggle('error', !isValid);
    field.querySelector('.error-msg').innerText = isValid ? '' : message;
    return isValid;
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameOk = check(nameInput, nameInput.value.trim() !== '', '이름을 입력해 주세요.');
    const emailOk = check(emailInput, emailRule.test(emailInput.value.trim()), '올바른 이메일을 입력해 주세요.');
    const messageOk = check(messageInput, messageInput.value.trim().length >= 10, '문의 내용을 10자 이상 적어 주세요.');

    if (nameOk && emailOk && messageOk) {
        modal.classList.add('open');
        form.reset();
    }
});

modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('modal-close')) {
        modal.classList.remove('open');
    }
});
