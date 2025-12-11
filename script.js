document.addEventListener('DOMContentLoaded', function() {
    addSmoothScrolling();
    checkEpicFreeGames();
    addAnimations();
});

function addSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function checkEpicFreeGames() {
    const epicBtn = document.querySelector('.btn');
    if (epicBtn) {
        epicBtn.addEventListener('click', function(e) {
            console.log('访问 Epic Games 免费游戏页面');
        });
    }
}

function addAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.method-card, .tip-card, .faq-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

const notificationButton = document.createElement('div');
notificationButton.className = 'notification-toggle';
notificationButton.innerHTML = '🔔';
notificationButton.title = '订阅免费游戏提醒';
notificationButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s, box-shadow 0.3s;
    z-index: 1000;
`;

notificationButton.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.1)';
    this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.4)';
});

notificationButton.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
});

notificationButton.addEventListener('click', function() {
    alert('功能提示：您可以通过以下方式订阅免费游戏通知：\n\n1. 在 Epic Games 账户设置中启用邮件通知\n2. 关注 @EpicGames 的官方社交媒体\n3. 使用第三方工具如 IsThereAnyDeal.com\n4. 加入 Reddit 的 r/GameDeals 社区');
});

document.body.appendChild(notificationButton);
