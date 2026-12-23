// HEADER SCROLL

const header = document.querySelector('.liquid-header');
let lastScroll = window.scrollY;

window.addEventListener('scroll', () => {
    const current = window.scrollY;

    if (current <= 10 || current < lastScroll - 8) {
        header.classList.remove('hide-header');
    } else if (current > lastScroll + 8) {
        header.classList.add('hide-header');
    }

    lastScroll = current;
}, { passive: true });


// COLLECTION TABS

const shell = document.getElementById('collectionShell');
const tabs = document.querySelectorAll('.collection-tab');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        shell.dataset.filter = filter;

        tabs.forEach(item => {
            item.classList.toggle('active', item === tab);
        });

        document.getElementById(
            filter === 'all' ? 'collection' : filter
        ).scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});


// LIPS CAROUSEL

const lipTrack = document.getElementById('lipTrack');

document.querySelector('.carousel-arrow.next').addEventListener('click', () => {
    lipTrack.scrollBy({
        left: lipTrack.clientWidth * 0.8,
        behavior: 'smooth'
    });
});

document.querySelector('.carousel-arrow.prev').addEventListener('click', () => {
    lipTrack.scrollBy({
        left: -lipTrack.clientWidth * 0.8,
        behavior: 'smooth'
    });
});


// PRODUCT CURSOR

const productCursor = document.getElementById('productCursor');
const hoverProducts = document.querySelectorAll('.lip-card, .product-card');

hoverProducts.forEach(product => {
    product.addEventListener('mouseenter', () => {
        productCursor.classList.add('is-visible');
    });

    product.addEventListener('mousemove', event => {
        productCursor.style.left = event.clientX + 'px';
        productCursor.style.top = event.clientY + 'px';
    });

    product.addEventListener('mouseleave', () => {
        productCursor.classList.remove('is-visible');
    });
});


// LOGIN AND SIGNUP ELEMENTS

const accountButton = document.getElementById('accountButton');

const loginOverlay = document.getElementById('loginOverlay');
const signupOverlay = document.getElementById('signupOverlay');

const closeLogin = document.getElementById('closeLogin');
const closeSignup = document.getElementById('closeSignup');

const createAccount = document.getElementById('createAccount');
const backToLogin = document.getElementById('backToLogin');


// USER LOGIN DISPLAY

let loggedUser = JSON.parse(localStorage.getItem('rhodeLoggedIn'));

function updateAccountButton() {

    if (loggedUser) {
        accountButton.textContent = loggedUser.name;
        accountButton.classList.add('account-name');
    } else {
        accountButton.innerHTML = `
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="8" r="3.5"/>
                <path d="M5 21c0-4 3.1-7 7-7s7 3 7 7"/>
            </svg>
        `;
        accountButton.classList.remove('account-name');
    }
}

// SHOW SAVED USER
updateAccountButton();

// ACCOUNT BUTTON
accountButton.addEventListener('click', function(e) {
    e.preventDefault();

    if (loggedUser) {

     showAccountPopup();
    } else {
        loginOverlay.classList.add('show');
    }
});


// CLOSE WINDOWS

function closeAccounts() {
    loginOverlay.classList.remove('show');
    signupOverlay.classList.remove('show');
}

closeLogin.addEventListener('click', closeAccounts);
closeSignup.addEventListener('click', closeAccounts);


// SWITCH TO SIGNUP

createAccount.addEventListener('click', function(e) {
    e.preventDefault();

    loginOverlay.classList.remove('show');
    signupOverlay.classList.add('show');
});


// SWITCH BACK TO LOGIN

backToLogin.addEventListener('click', function(e) {
    e.preventDefault();

    signupOverlay.classList.remove('show');
    loginOverlay.classList.add('show');
});


// CLOSE WHEN CLICKING OUTSIDE

[loginOverlay, signupOverlay].forEach(overlay => {
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeAccounts();
        }
    });
});


// ESCAPE KEY

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeAccounts();
    }
});


// LOCAL STORAGE

function getAccounts() {
    return JSON.parse(localStorage.getItem('rhodeAccounts')) || [];
}


// CREATE ACCOUNT

const signupForm = document.getElementById('signupForm');

signupForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim().toLowerCase();
    const password = document.getElementById('signupPassword').value;
    const confirm = document.getElementById('confirmPassword').value;

    if (password !== confirm) {
       showRhodeMessage('Passwords do not match!');
        return;
    }

    const accounts = getAccounts();

    const exists = accounts.some(account => account.email === email);

    if (exists) {
       showRhodeMessage('This email is already registered!');
        return;
    }

    accounts.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem('rhodeAccounts', JSON.stringify(accounts));

   showRhodeMessage('Your account has been created successfully!');

    signupForm.reset();

    signupOverlay.classList.remove('show');
    loginOverlay.classList.add('show');

    document.querySelector('#loginForm input[type="email"]').value = email;
});


// LOGIN

const loginForm = document.getElementById('loginForm');

loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const email = loginForm.querySelector('input[type="email"]').value.trim().toLowerCase();
    const password = loginForm.querySelector('input[type="password"]').value;

    const accounts = getAccounts();

    const user = accounts.find(account =>
        account.email === email && account.password === password
    );

   if (user) {
   showRhodeMessage('Welcome back, ' + user.name + '!');

    loggedUser = {
        name: user.name,
        email: user.email
    };

    localStorage.setItem(
        'rhodeLoggedIn',
        JSON.stringify(loggedUser)
    );

    updateAccountButton();

    closeAccounts();
    loginForm.reset();

} else {
        alert('Email or password is incorrect!');
    }
});
// ACCOUNT POPUP

const accountPopup = document.getElementById('accountPopup');

function showAccountPopup() {
    document.getElementById('accountWelcome').textContent =
        'WELCOME, ' + loggedUser.name.toUpperCase();

    accountPopup.classList.add('show');
}

document.getElementById('closeAccountPopup').addEventListener('click', () => {
    accountPopup.classList.remove('show');
});

document.getElementById('logoutButton').addEventListener('click', () => {

    localStorage.removeItem('rhodeLoggedIn');

    loggedUser = null;

    updateAccountButton();

    accountPopup.classList.remove('show');

});

accountPopup.addEventListener('click', (e) => {
    if (e.target === accountPopup) {
        accountPopup.classList.remove('show');
    }
});

function showRhodeMessage(message) {
    const notification = document.createElement('div');

    notification.textContent = message;

    notification.style.cssText = `
        position: fixed;
        top: 12%;
        left: 50%;
        transform: translateX(-50%);
        background: #faf5f1;
        color: #554744;
        padding: 1.2em 2em;
        border: 1px solid #b99d9b;
        border-radius: 2em;
        font-size: .9em;
        letter-spacing: .08em;
        z-index: 99999;
        box-shadow: 0 0.5em 2em #55474422;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}