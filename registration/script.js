let form = document.getElementById('form');
let agree = document.getElementById('agree');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (agree.checked) {
        console.log("Регистрация успешна");
    } else {
        console.log("Регистрация не выполнена");
    }
});