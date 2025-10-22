const body = document.body;

const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
    if (theme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light'); 
    } else {
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark'); 
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && savedTheme === 'light') {
        applyTheme('light');
    } 
    else {
        applyTheme('dark');
    }
});

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const isLight = body.classList.contains('light-mode');
        if (isLight) {
            applyTheme('dark'); 
        } else {
            applyTheme('light'); 
        }
    });
}

const inputTelefone = document.getElementById('telefone');

function maskTelefone(event) {

    let value = event.target.value.replace(/\D/g, ''); 
    value = value.substring(0, 11);
    let tel_formatado = '';
    if (value.length > 0) {
        tel_formatado += '(' + value.substring(0, 2);
    }

    if (value.length >= 2) {
        tel_formatado += ') ' + value.substring(2, 7);
    }

    if (value.length > 7) {
        tel_formatado = '(' + value.substring(0, 2) + ') ' + value.substring(2, 7) + '-' + value.substring(7, 11);
    }
    
    event.target.value = tel_formatado;
}
if (inputTelefone) {
    inputTelefone.addEventListener('input', maskTelefone);
}