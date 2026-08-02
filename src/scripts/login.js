const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
    event.preventDefault();

    const emailValue = email.value;
    const passwordValue = password.value;

    if (
        emailValue === '' ||
        passwordValue === ''
    ) return alert('Preencha todos os campos.');

    if (
        emailValue !== sessionStorage.getItem('email') ||
        passwordValue !== sessionStorage.getItem('password')
    ) return alert('E-mail ou senha incorreto(a).');

    alert('Acesso permitido.');

    window.location.href = 'https://google.com/search?q=67';
});
