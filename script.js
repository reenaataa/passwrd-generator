const inputEl = document.getElementById('password');
const copyBtnEls = document.querySelectorAll('.copy-btn');
const newPassEl = document.querySelector('.newPassword-btn');
const uppercaseCheck = document.getElementById('uppercase-check');
const numberCheck = document.getElementById('number-check');
const symbolCheck = document.getElementById('symbol-check');
const securityIndicatorBarEl = document.getElementById('security-indicator-bar');

let passwordLength = 16;

// Função de gerar senha
function generatePassword() {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '1234567890';
    const symbolChars = '?@&*()[]{}$!#+/=%<>~_:.';

    if (uppercaseCheck.checked) {
        chars += uppercaseChars;
    }

    if (numberCheck.checked) {
        chars += numberChars
    }

    if (symbolCheck.checked) {
        chars += symbolChars
    }

    let password = '';

    for (let i = 0; i < passwordLength; i++) {
        const randomNumber = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNumber, randomNumber + 1)
    }

    // passa senha pro input
    inputEl.value = password;

    calculateQuality();
    calculateFontSize();
}

// Calcula força da senha
function calculateQuality() {
    const percent = Math.round(
        (passwordLength / 64) * 25
        + (uppercaseCheck.checked ? 15 : 0)
        + (numberCheck.checked ? 25 : 0)
        + (symbolCheck.checked ? 35 : 0)
    );


    securityIndicatorBarEl.style.width = `${percent}%`;

    if (percent > 69) {
        securityIndicatorBarEl.classList.remove('critical')
        securityIndicatorBarEl.classList.remove('warning')
        securityIndicatorBarEl.classList.add('safe')
    } else if (percent > 50) {
        securityIndicatorBarEl.classList.remove('critical')
        securityIndicatorBarEl.classList.add('warning')
        securityIndicatorBarEl.classList.remove('safe')
    } else {
        securityIndicatorBarEl.classList.add('critical')
        securityIndicatorBarEl.classList.remove('warning')
        securityIndicatorBarEl.classList.remove('safe')
    }

    if (percent >= 100) {
        securityIndicatorBarEl.classList.add('completed')
    } else {
        securityIndicatorBarEl.classList.remove('completed')
    }
}

function calculateFontSize() {
    if (passwordLength > 45) {
        inputEl.classList.remove('font-sm')
        inputEl.classList.remove('font-xs')
        inputEl.classList.add('font-xxs')
    } else if (passwordLength > 32) {
        inputEl.classList.remove('font-sm')
        inputEl.classList.add('font-xs')
        inputEl.classList.remove('font-xxs')
    } else if (passwordLength > 22) {
        inputEl.classList.add('font-sm')
        inputEl.classList.remove('font-xs')
        inputEl.classList.remove('font-xxs')
    } else {
        inputEl.classList.remove('font-sm')
        inputEl.classList.remove('font-xs')
        inputEl.classList.remove('font-xxs')
    }
}

// Função de copiar a senha
function copy() {
    if (!inputEl.value) return;
    navigator.clipboard.writeText(inputEl.value);

    const notif = document.createElement('div');
    notif.textContent = 'Senha copiada para área de transferência!';
    notif.style.position = 'fixed';
    notif.style.top = '188px';
    notif.style.right = '40.5%';
    notif.style.background = '#4b4b59';
    notif.style.color = '#fff';
    notif.style.padding = '10px 20px';
    notif.style.borderRadius = '8px';
    notif.style.boxShadow = '#00000059 0px 3px 10px';
    notif.style.fontSize = '16px';
    notif.style.zIndex = '1000';
    notif.style.opacity = '1';
    notif.style.transition = 'opacity 0.3s';

    document.body.appendChild(notif);

    setTimeout(() => notif.style.opacity = '1', 10);
    setTimeout(() => {
        notif.style.opacity = '0';
        setTimeout(() => notif.remove(), 300);
    }, 1500);
}

// Evento que conecta o input range para definir tamanho da senha
const passwordLengthEl = document.getElementById('password-length');
passwordLengthEl.addEventListener('input', function () {
    passwordLength = passwordLengthEl.value;
    document.getElementById('password-length-text').innerText = passwordLength;
    generatePassword();
});

uppercaseCheck.addEventListener('click', generatePassword)
numberCheck.addEventListener('click', generatePassword)
symbolCheck.addEventListener('click', generatePassword)

// Evento de copiar no click
copyBtnEls.forEach(btn => {
    btn.addEventListener('click', copy);
})

newPassEl.addEventListener('click', generatePassword);

generatePassword();