const email = document.querySelector('input[type="email"]');
const newPassword = document.querySelector('#new-password');
const confirmNewPassword = document.querySelector('#confirm-new-password');
const button = document.querySelector('button');

button.addEventListener('click', (event) => {
    event.preventDefault();

    const emailValue = email.value;
    const newPasswordValue = newPassword.value;
    const confirmNewPasswordValue = confirmNewPassword.value;

    if (
        !emailValue ||
        !newPasswordValue ||
        !confirmNewPasswordValue
    ) return alert('Preencha todos os campos.');

    if (emailValue !== sessionStorage.getItem('email'))
        return alert('E-mail não cadastrado.');

    if (newPasswordValue !== confirmNewPasswordValue)
        return alert('As senhas não coincidem.');

    sessionStorage.setItem('password', newPasswordValue);

    alert('Senha recuperada com sucesso.');

    window.location.href = './login.html';
});