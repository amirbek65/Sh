document.addEventListener('DOMContentLoaded', () => {

    // --- База Данных Переводов ---
    const translations = {
        en: {
            title: "Will you go on a date with me? ❤️",
            yesBtn: "Yes 💖",
            noBtn: "No 😢",
            successTitle: "Yay, Shahina! 🎉",
            textDate: "📅 Date: 8th, 7:00 PM",
            textLoc: "📍 Location: Anhor Park",
            textDress: "🌹 Dress Code: Be Yourself",
            textWait: "💖 I can’t wait to see you.",
            tgText: "📱 Text him that I agree",
            tgTextValue: "I agree! ❤️",
            noPopups: [
                "Are you sure? 🥺",
                "Give me a chance ❤️",
                "Please? 😭",
                "Think again 💕",
                "Maybe just one date? 🌹",
                "I made this just for you 😢"
            ]
        },
        ru: {
            title: "Пойдёшь со мной на свидание? ❤️",
            yesBtn: "Да 💖",
            noBtn: "Нет 😢",
            successTitle: "Ура, Шахина! 🎉",
            textDate: "📅 Дата: 8 число, 19:00",
            textLoc: "📍 Место: Анхор Парк",
            textDress: "🌹 Дресс-код: Будь собой",
            textWait: "💖 Не могу дождаться нашей встречи.",
            tgText: "📱 Написать ему, что я согласна",
            tgTextValue: "Я согласна! ❤️",
            noPopups: [
                "Ты уверен(а)? 🥺",
                "Дай мне шанс ❤️",
                "Пожалуйста? 😭",
                "Подумай ещё раз 💕",
                "Может хотя бы одно свидание? 🌹",
                "Я сделал это специально для тебя 😢"
            ]
        }
    };

    let currentLang = 'ru';
    let noClickCount = 0;
    const MAX_NO_CLICKS = 4;

    // --- Ссылки на элементы интерфейса ---
    const loader = document.getElementById('loader');
    const langBtns = document.querySelectorAll('.lang-btn');
    const questionText = document.getElementById('questionText');
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const btnZone = document.getElementById('btnZone');
    const questionSection = document.getElementById('questionSection');
    const successSection = document.getElementById('successSection');

    const successTitle = document.getElementById('successTitle');
    const textDate = document.getElementById('textDate');
    const textLoc = document.getElementById('textLoc');
    const textDress = document.getElementById('textDress');
    const textWait = document.getElementById('textWait');
    const tgLink = document.getElementById('tgLink');
    const tgText = document.getElementById('tgText');

    const modalOverlay = document.getElementById('modalOverlay');
    const modalMessage = document.getElementById('modalMessage');
    const modalCloseBtn = document.getElementById('modalCloseBtn');

    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    const particlesContainer = document.getElementById('particles-container');

    // --- Скрытие загрузчика ---
    window.addEventListener('load', () => {
        setTimeout(() => { loader.classList.add('fade-out'); }, 600);
    });

    // --- Фоновые сердечки ---
    function spawnAmbientHearts() {
        const heartCount = 12;
        const heartsArr = ['❤️', '💖', '💕', '✨'];
        for (let i = 0; i < heartCount; i++) {
            createFloatingHeart(heartsArr[Math.floor(Math.random() * heartsArr.length)]);
        }
    }

    function createFloatingHeart(char) {
        const el = document.createElement('div');
        el.className = 'floating-heart';
        el.innerText = char;
        el.style.left = Math.random() * 100 + 'vw';
        el.style.fontSize = (Math.random() * 18 + 14) + 'px';
        el.style.animationDuration = (Math.random() * 4 + 6) + 's';
        el.style.animationDelay = (Math.random() * 5) + 's';
        particlesContainer.appendChild(el);
    }
    spawnAmbientHearts();

    // --- Обновление языка интерфейса + Ссылка Telegram ---
    function updateLanguage(lang) {
        currentLang = lang;
        langBtns.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-lang') === lang));

        questionText.innerHTML = translations[lang].title;
        yesBtn.innerHTML = translations[lang].yesBtn;
        if (noBtn) noBtn.innerHTML = translations[lang].noBtn;
        successTitle.innerHTML = translations[lang].successTitle;
        textDate.innerHTML = translations[lang].textDate;
        textLoc.innerHTML = translations[lang].textLoc;
        textDress.innerHTML = translations[lang].textDress;
        textWait.innerHTML = translations[lang].textWait;
        tgText.innerHTML = translations[lang].tgText;

        // Кодируем отправляемый текст для Телеграма
        const encodedText = encodeURIComponent(translations[lang].tgTextValue);
        tgLink.href = `https://t.me/smt132?text=${encodedText}`;
    }

    langBtns.forEach(btn => {
        btn.addEventListener('click', () => updateLanguage(btn.getAttribute('data-lang')));
    });
    updateLanguage(currentLang);

    // --- Плеер ---
    let isPlaying = false;
    musicToggle.addEventListener('click', () => {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                musicToggle.style.background = 'rgba(255, 77, 109, 0.25)';
            }).catch(e => console.log(e));
        } else {
            bgMusic.pause();
            isPlaying = false;
            musicToggle.style.background = 'rgba(255, 255, 255, 0.5)';
        }
    });

    // --- Логика Побега кнопки "Нет" (Внутри карточки) ---
    function teleportNoButton() {
        if (noClickCount === 0) return;

        const zoneWidth = btnZone.offsetWidth;
        const zoneHeight = btnZone.offsetHeight;
        const btnWidth = noBtn.offsetWidth;
        const btnHeight = noBtn.offsetHeight;

        const maxX = zoneWidth - btnWidth - 12;
        const maxY = zoneHeight - btnHeight - 12;

        const randomX = Math.max(12, Math.floor(Math.random() * maxX));
        const randomY = Math.max(12, Math.floor(Math.random() * maxY));

        noBtn.style.position = 'absolute';
        noBtn.style.margin = '0';
        noBtn.style.left = randomX + 'px';
        noBtn.style.top = randomY + 'px';
    }

    // Движение мышки (десктоп)
    document.addEventListener('mousemove', (e) => {
        if (noBtn.style.position !== 'absolute' || noClickCount >= MAX_NO_CLICKS) return;

        const rect = noBtn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const distance = Math.hypot(e.clientX - btnCenterX, e.clientY - btnCenterY);

        if (distance < 75) {
            teleportNoButton();
        }
    });

    noBtn.addEventListener('mouseenter', teleportNoButton);

    // Мобильный тач
    noBtn.addEventListener('touchstart', (e) => {
        if (noClickCount > 0 && noClickCount < MAX_NO_CLICKS) {
            e.preventDefault();
            teleportNoButton();
        }
    });

    // Клик "Нет"
    noBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        noClickCount++;
        showNoModal();
    });

    // --- Модальное окно ---
    function showNoModal() {
        const pool = translations[currentLang].noPopups;
        const msgIndex = (noClickCount - 1) % pool.length;
        modalMessage.innerText = pool[msgIndex];
        modalOverlay.classList.remove('hidden');
    }

    modalCloseBtn.addEventListener('click', () => {
        modalOverlay.classList.add('hidden');

        if (noClickCount >= MAX_NO_CLICKS) {
            noBtn.style.opacity = '0';
            noBtn.style.transform = 'scale(0)';
            setTimeout(() => { noBtn.remove(); }, 350);
        } else {
            teleportNoButton();
        }
    });

    // --- Салют Сердец ("Да") ---
    function spawnCelebrationBurst() {
        const colors = ['#ff4d6d', '#ff758f', '#ff8fa3', '#c9184a'];
        const burstCount = 70;

        for (let i = 0; i < burstCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'confetti';

            if (Math.random() > 0.45) {
                particle.innerText = ['❤️', '💖', '💕', '✨'][Math.floor(Math.random() * 4)];
                particle.style.fontSize = (Math.random() * 20 + 12) + 'px';
            } else {
                particle.style.width = (Math.random() * 10 + 6) + 'px';
                particle.style.height = (Math.random() * 10 + 6) + 'px';
                particle.style.background = colors[Math.floor(Math.random() * colors.length)];
                particle.style.borderRadius = '50%';
            }

            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.animationDuration = (Math.random() * 2 + 1.5) + 's';
            particle.style.animationDelay = (Math.random() * 0.3) + 's';

            particlesContainer.appendChild(particle);
            particle.addEventListener('animationend', () => { particle.remove(); });
        }
    }

    yesBtn.addEventListener('click', () => {
        document.body.classList.add('success-glow-active');
        spawnCelebrationBurst();

        questionSection.style.opacity = '0';
        questionSection.style.transform = 'scale(0.96)';

        setTimeout(() => {
            questionSection.classList.add('hidden');
            successSection.classList.remove('hidden');

            setInterval(() => {
                if (Math.random() > 0.25) {
                    createFloatingHeart(['❤️', '💖', '✨'][Math.floor(Math.random() * 3)]);
                }
            }, 250);
        }, 350);
    });
});