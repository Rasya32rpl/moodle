document.addEventListener('DOMContentLoaded', function () {
    const error = document.querySelector('.js-login-error');
    const card = document.querySelector('.login-card');

    if (error && card) {
        card.classList.add('shake');

        // hapus class biar bisa shake lagi kalau submit ulang
        setTimeout(() => {
            card.classList.remove('shake');
        }, 500);
    }
});
