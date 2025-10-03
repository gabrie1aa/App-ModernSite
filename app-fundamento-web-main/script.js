// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades
    initializeNavigation();
    initializeMobileMenu();
    initializeRegisterForm();
    initializeLoginForm(); // Adiciona a inicialização do formulário de login
});

/*** Função para scroll suave até uma seção
* @param {string} sectionId - ID da seção alvo*/
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/*** Inicializar navegação suave*/
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link, .nav-link-mobile');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            closeMobileMenu();
        });
    });
}

/*** Inicializa o menu mobile (hamburger)*/
function initializeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');

    if (menuToggle && navMobile) {
        menuToggle.addEventListener('click', function() {
            toggleMobileMenu();
        });

        document.addEventListener('click', function(event) {
            if (!menuToggle.contains(event.target) && !navMobile.contains(event.target)) {
                closeMobileMenu();
            }
        });
    }
}

/*** Alternar visibilidade do menu mobile*/
function toggleMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    menuToggle.classList.toggle('active');
    navMobile.classList.toggle('active');
}

/*** Fecha o menu mobile*/
function closeMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');
    if (menuToggle && navMobile) {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
    }
}

// --- LÓGICA GERAL DE FORMULÁRIOS ---

/** * Validar e-mail usando regex
 * @param {string} email - E-mail a ser validado
 * @returns {boolean} - Se o e-mail é válido
*/
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/*** Exibir erros de campo
 * @param {string} fieldName - Nome do campo
 * @param {string} message - Mensagem de erro
 */
function showFieldError(fieldName, message) {
    const input = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}Error`);
    if (input && errorElement) {
        input.classList.add('error');
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
}

/**
 * Limpar erros dos campos
 * @param {string} fieldName - Nome do Campo
 */
function clearFieldError(fieldName) {
    const input = document.getElementById(fieldName);
    const errorElement = document.getElementById(`${fieldName}Error`);
    if (input && errorElement) {
        input.classList.remove('error');
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
}


// --- FORMULÁRIO DE CADASTRO ---

let registerFormData = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
};

function initializeRegisterForm() {
    const form = document.getElementById('registerForm');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        handleRegisterFormSubmit();
    });

    // Limpar erros ao digitar
    form.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('input', () => clearFieldError(input.id));
    });
}

function validateRegisterField(fieldName, value) {
    let isValid = true;
    let errorMessage = '';

    switch (fieldName) {
        case 'name':
            if (!value.trim()) {
                errorMessage = 'Nome é obrigatório';
                isValid = false;
            } else if (value.trim().length < 2) {
                errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                isValid = false;
            }
            break;
        case 'email':
            if (!value.trim()) {
                errorMessage = 'E-mail é obrigatório';
                isValid = false;
            } else if (!isValidEmail(value)) {
                errorMessage = 'E-mail inválido';
                isValid = false;
            }
            break;
        case 'password':
            if (!value) {
                errorMessage = 'Senha é obrigatória';
                isValid = false;
            } else if (value.length < 6) {
                errorMessage = 'Senha deve ter pelo menos 6 caracteres';
                isValid = false;
            }
            break;
        case 'confirmPassword':
            const passwordValue = document.getElementById('password').value;
            if (!value) {
                errorMessage = 'Confirmação de senha é obrigatória';
                isValid = false;
            } else if (value !== passwordValue) {
                errorMessage = 'Senhas não coincidem';
                isValid = false;
            }
            break;
    }

    if (!isValid) {
        showFieldError(fieldName, errorMessage);
    }
    return isValid;
}

function handleRegisterFormSubmit() {
    const form = document.getElementById('registerForm');
    const submitBtn = document.getElementById('submitBtn');
    let isFormValid = true;

    // Atualiza o objeto formData e valida cada campo
    for (const fieldName in registerFormData) {
        const input = document.getElementById(fieldName);
        if(input){
            registerFormData[fieldName] = input.value;
            if (!validateRegisterField(fieldName, input.value)) {
                isFormValid = false;
            }
        }
    }

    if (!isFormValid) {
        console.log("❌ Formulário de cadastro contém erros.");
        return;
    }

    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    submitBtn.textContent = 'Cadastrando...';

    setTimeout(() => {
        console.log("✅ CADASTRO REALIZADO COM SUCESSO!");
        console.log("DADOS DO USUÁRIO:", registerFormData);
        alert("Cadastro realizado com sucesso!\nVerifique o console (F12) para ver os dados.");
        form.reset();
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
        submitBtn.textContent = "Criar conta";
    }, 1500);
}


// --- FORMULÁRIO DE LOGIN ---

function initializeLoginForm() {
    const form = document.getElementById('loginForm');
    if (!form) return;

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        handleLoginFormSubmit();
    });

     // Limpar erros ao digitar
     form.querySelectorAll('.form-input').forEach(input => {
        input.addEventListener('input', () => clearFieldError(input.id));
    });
}

function handleLoginFormSubmit() {
    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    let isFormValid = true;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Validação do E-mail
    if (!isValidEmail(email)) {
        showFieldError('loginEmail', 'Por favor, insira um e-mail válido.');
        isFormValid = false;
    }

    // Validação da Senha
    if (password.length < 6) {
        showFieldError('loginPassword', 'A senha deve ter no mínimo 6 caracteres.');
        isFormValid = false;
    }

    // Se o formulário for válido, exibe no console
    if (isFormValid) {
        console.log("=".repeat(50));
        console.log("✅ TENTATIVA DE LOGIN");
        console.log("=".repeat(50));
        console.log(`E-mail: ${email}`);
        console.log(`Senha: ${password}`);
        console.log("Data/Hora: ", new Date().toLocaleString("pt-BR"));
        console.log("=".repeat(50));

        alert("Login efetuado com sucesso!\n\nVerifique o console do navegador (F12) para ver os dados enviados.");
        document.getElementById('loginForm').reset();
    } else {
        console.log("❌ Formulário de login contém erros.");
    }
}