document.addEventListener('DOMContentLoaded', () => {
    const regLink = document.getElementById('regLink');
    if (regLink) {
        regLink.href = 'registration/reg.html?redirect=' + encodeURIComponent(window.location.pathname);
    }
});