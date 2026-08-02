const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');
const button = document.querySelector('button');

const user = {
    email: 'admin@email.com',
    password: 123456
}

button.addEventListener('click', (event) => {
    event.preventDefault();

    const emailValue = email.value;
    const passwordValue = password.value;

    if (
        emailValue === '' ||
        passwordValue === ''
    ) return alert('Preencha todos os campos.');

    if (
        emailValue !== user.email ||
        Number(passwordValue) !== user.password
    ) return alert('E-mail ou senha incorreto(a).');

    alert('Acesso permitido.');

    window.location.href = 'https://google.com/search?q=67';
});
