// Selecionando elementos do DOM
const card = document.getElementById('profileCard');
const themeToggle = document.getElementById('themeToggle');
const followBtn = document.getElementById('followBtn');
const moreInfoBtn = document.getElementById('moreInfoBtn');
const extraInfo = document.getElementById('extraInfo');
const followerCount = document.getElementById('followerCount');
const avatar = document.getElementById('avatar');

// Variáveis de estado
let isFollowing = false;
let followers = 128;

// Atualizar contador inicial
followerCount.textContent = followers;

// ========== 1. TEMA CLARO/ESCURO ==========
// Verificar tema salvo no localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// Função para alternar tema
function toggleTheme() {
    document.body.classList.toggle('dark');

    const isDark = document.body.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    // Mudar ícone do botão
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

// Evento do botão de tema
themeToggle.addEventListener('click', toggleTheme);

// ========== 2. BOTÃO SEGUIR ==========
function handleFollow() {
    isFollowing = !isFollowing;

    if (isFollowing) {
        followers++;
        followBtn.textContent = 'Seguindo';
        followBtn.classList.add('following');

        // Efeito de feedback
        followBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            followBtn.style.transform = 'scale(1)';
        }, 200);

        // Mostrar notificação temporária
        showNotification(`✨ Você começou a seguir ${document.getElementById('userName').textContent}`);
    } else {
        followers--;
        followBtn.textContent = 'Seguir';
        followBtn.classList.remove('following');

        followBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            followBtn.style.transform = 'scale(1)';
        }, 200);

        showNotification(`👋 Você deixou de seguir ${document.getElementById('userName').textContent}`);
    }

    // Atualizar contador com animação
    updateFollowerCount();
}

// Função para atualizar contador com animação
function updateFollowerCount() {
    // Animar o contador
    followerCount.style.transform = 'scale(1.2)';
    setTimeout(() => {
        followerCount.style.transform = 'scale(1)';
    }, 200);

    followerCount.textContent = followers;
}

// Evento do botão seguir
followBtn.addEventListener('click', handleFollow);

// ========== 3. BOTÃO VER MAIS ==========
function toggleExtraInfo() {
    extraInfo.classList.toggle('show');

    // Mudar texto do botão
    if (extraInfo.classList.contains('show')) {
        moreInfoBtn.textContent = 'Ver menos';

        // Animação suave
        moreInfoBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            moreInfoBtn.style.transform = 'scale(1)';
        }, 200);
    } else {
        moreInfoBtn.textContent = 'Ver mais';

        moreInfoBtn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            moreInfoBtn.style.transform = 'scale(1)';
        }, 200);
    }
}

// Evento do botão ver mais
moreInfoBtn.addEventListener('click', toggleExtraInfo);

// ========== 4. EFEITOS ADICIONAIS ==========

// Função para mostrar notificação temporária
function showNotification(message) {
    // Criar elemento de notificação
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background-color: var(--primary-color);
        color: white;
        padding: 10px 20px;
        border-radius: 10px;
        font-size: 14px;
        z-index: 1000;
        animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Remover após 2 segundos
    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Adicionar animação de slideUp
const style = document.createElement('style');
style.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ========== 5. EFECTO HOVER NO CARD ==========
card.addEventListener('mouseenter', () => {
    card.style.transition = 'all 0.3s ease';
});

// ========== 6. CLICK NOS ÍCONES SOCIAIS ==========
const socialLinks = {
    github: 'https://github.com/GiliardeO',      // Substitua pelo seu GitHub
    linkedin: 'https://www.linkedin.com/in/giliarde-de-oliveira-luna-de-souza-080844191/', // Substitua pelo seu LinkedIn
};

// Função para configurar todos os links das redes sociais
function setupSocialLinks() {
    // GitHub
    const githubLink = document.getElementById('githubLink');
    if (githubLink) {
        githubLink.href = socialLinks.github;
        githubLink.setAttribute('target', '_blank');
        githubLink.setAttribute('rel', 'noopener noreferrer');
        githubLink.setAttribute('title', 'Visite meu GitHub');
    }

    // LinkedIn
    const linkedinLink = document.getElementById('linkedinLink');
    if (linkedinLink) {
        linkedinLink.href = socialLinks.linkedin;
        linkedinLink.setAttribute('target', '_blank');
        linkedinLink.setAttribute('rel', 'noopener noreferrer');
        linkedinLink.setAttribute('title', 'Visite meu LinkedIn');
    }
    console.log('✅ Links das redes sociais configurados com sucesso!');
}

setupSocialLinks();

// ========== 7. DAR AS BOAS-VINDAS ==========
console.log('🎉 Card de perfil carregado com sucesso!');

// Mostrar mensagem de boas-vindas após 1 segundo
setTimeout(() => {
    showNotification('👋 Bem-vindo ao seu card de perfil interativo!');
}, 1000);