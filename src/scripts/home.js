const button = document.querySelector('button');
const title = document.querySelector('h1');

title.textContent = `Olá, ${sessionStorage.getItem('name')}!`;

button.addEventListener('click', () => {
    const decision = window.confirm('Deseja mesmo sair?');

    if (!decision) return;

    title.textContent = 'Saindo.';
    button.disabled = true;

    setTimeout(() => {
        title.textContent = 'Saindo..';
    }, 1000);

    setTimeout(() => {
        title.textContent = 'Saindo...';
    }, 2000);

    setTimeout(() => {
        window.location.href = './login.html';
    }, 3000);
});
