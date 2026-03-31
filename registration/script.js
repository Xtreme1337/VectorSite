const params = new URLSearchParams(window.location.search);
const redirectUrl = params.get('redirect') || '/'; // если не указан, возвращаем на /

const form = document.getElementById('form');
const agree = document.getElementById('agree');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    if (agree.checked) {
        console.log("Регистрация успешна");
        alert("Регистрация успешна!");

        if (redirectUrl.startsWith('/')) {
            window.location.href = redirectUrl;
        } else {
            window.location.href = '/';
        }

    } else {
        console.log("Регистрация не выполнена");
        alert("Вы должны согласиться с условиями!");
    }
});