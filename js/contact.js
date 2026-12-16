const submitBtn = document.querySelector('.submit-btn');

const nameInput = document.querySelector('.name');
const nameErrorField = document.querySelector('.name-error');

const emailInput = document.querySelector('.email');
const emailErrorField = document.querySelector('.email-error');

const messageInput = document.querySelector('.message');
const messageErrorField = document.querySelector('.message-error');

const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal-close');

const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const nameFieldErrorMessage = '이름을 입력해 주세요.';
const emailFieldErrorMessage = '올바른 이메일을 입력해 주세요.';
const messageFieldErrorMessage = '문의 내용을 10자 이상 적어 주세요.';

const field = 0;
const errorField = 1
const condition = 2;
const errorMessage = 3;

//에러 조건 처리 후 메시지 붙임.
function check(object){
    if(object[condition]){
        object[field].classList.add('error');
        object[errorField].textContent = object[errorMessage];
    }else{
        object[field].classList.remove('error');
        object[errorField].textContent = '';
    }

    //조건이 참인 경우 에러가 있어 invalid하니 !valid 반환 안 쓰긴 하는데 유의미한 값의 반환은 나쁠건 없으니 일단 둠.
    return object[condition];
}

submitBtn.addEventListener('click', () => {
    let isValid = true;
    //조건 정리;
    let name = [nameInput, nameErrorField, nameInput.value.trim() === '', nameFieldErrorMessage];
    let email = [emailInput, emailErrorField, emailRule.test(emailInput.value.trim()) === false, emailFieldErrorMessage];
    let message = [messageInput, messageErrorField, messageInput.value.trim().length < 10, messageFieldErrorMessage];
    let objects = [name, email, message];

    //각 객체별 조건 확인
    objects.forEach((object) => {check(object);})

    //하나라도 false라면 false반환 
    isValid = !(name[condition] || email[condition] || message[condition]);

    if(isValid){
        objects.forEach((object) => {
            object[field].value = '';
        });
        modal.classList.add('open');
    }
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('open');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('open');
    }
});
