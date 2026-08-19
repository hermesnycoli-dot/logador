const name = document.querySelector('input[type="text"]');
const email = document.querySelector('input[type="email"]');
const password = document.querySelector('input[type="password"]');
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
    event.preventDefault();

    const nameValue = name.value;
    const emailValue = email.value;
    const passwordValue = password.value;

    if (
        emailValue === '' ||
        passwordValue === ''
    ) return alert('Preencha todos os campos.');
    
    sessionStorage.setItem('name', nameValue);
    sessionStorage.setItem('email', emailValue);
    sessionStorage.setItem('password', passwordValue);

    alert('Cadastro realizado com sucesso.');

    window.location.href = './login.html';
});