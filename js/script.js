// 页面加载完成后的初始化
window.addEventListener('DOMContentLoaded', function() {
    // 搜索框功能
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    searchInput.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });

    // 用户名输入验证
    const usernameInput = document.querySelector('.username-input');
    const getStartedBtn = document.querySelector('.btn-get-started');

    usernameInput.addEventListener('input', function() {
        validateUsername();
    });

    function validateUsername() {
        const username = usernameInput.value.trim();
        if (username.length > 0) {
            getStartedBtn.disabled = false;
            getStartedBtn.classList.remove('disabled');
        } else {
            getStartedBtn.disabled = true;
            getStartedBtn.classList.add('disabled');
        }
    }

    // 注册按钮点击事件
    getStartedBtn.addEventListener('click', function(e) {
        const username = usernameInput.value.trim();
        if (username) {
            alert(`感谢 ${username}！在真实的GitHub网站上，您将被引导至注册流程。`);
        }
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 导航栏滚动效果
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });

    // 存储库卡片悬停效果增强
    const repoCards = document.querySelectorAll('.repo-card');
    repoCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.transition = 'transform 0.2s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // 功能卡片交互效果
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        card.addEventListener('click', function() {
            alert(`这是第 ${index + 1} 个功能卡片：${this.querySelector('h3').textContent}`);
        });
    });

    // 模拟登录按钮点击
    const signInBtn = document.querySelector('.btn-sign-in');
    signInBtn.addEventListener('click', function() {
        alert('在真实的GitHub网站上，您将被引导至登录页面。');
    });

    // 模拟注册按钮点击
    const signUpBtn = document.querySelector('.btn-sign-up');
    signUpBtn.addEventListener('click', function() {
        alert('在真实的GitHub网站上，您将被引导至注册页面。');
    });

    // 初始化用户名验证状态
    validateUsername();
});

// 添加搜索框样式（JavaScript动态添加的类需要对应的CSS）
const style = document.createElement('style');
style.textContent = `
    .search-bar.focused input {
        background-color: white;
        color: #24292e;
        border-color: #0366d6;
        box-shadow: 0 0 0 3px rgba(3, 102, 214, 0.1);
    }
    
    .btn-get-started.disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
    
    .navbar.scrolled {
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);