// ==========================================
// VALENTINE WEBSITE - INTERACTIVE FEATURES
// Pink & White Theme
// ==========================================

// ==========================================
// BACKGROUND MUSIC CONTROL
// ==========================================
function initializeMusic() {
    const music = document.getElementById('bgMusic');
    const musicControl = document.getElementById('musicControl');
    const musicIcon = musicControl.querySelector('.music-icon');
    const musicText = musicControl.querySelector('.music-text');
    let isPlaying = false;

    // Function to play music
    const playMusic = () => {
        music.play().then(() => {
            isPlaying = true;
            musicControl.classList.add('playing');
            musicControl.classList.remove('paused');
            musicIcon.textContent = '🎵';
            musicText.textContent = 'Putar';
        }).catch(err => {
            console.log('Auto-play blocked:', err);
        });
    };

    // Function to pause music
    const pauseMusic = () => {
        music.pause();
        isPlaying = false;
        musicControl.classList.remove('playing');
        musicControl.classList.add('paused');
        musicIcon.textContent = '⏸️';
        musicText.textContent = 'Jeda';
    };

    // Toggle music on button click
    musicControl.addEventListener('click', () => {
        if (isPlaying) {
            pauseMusic();
        } else {
            playMusic();
        }
    });

    // Auto-play music when user first interacts with page
    const startMusic = () => {
        if (!isPlaying) {
            playMusic();
        }
        // Remove event listeners after first interaction
        document.removeEventListener('click', startMusic);
        document.removeEventListener('touchstart', startMusic);
        document.removeEventListener('scroll', startMusic);
    };

    // Add event listeners for user interaction
    document.addEventListener('click', startMusic);
    document.addEventListener('touchstart', startMusic);
    document.addEventListener('scroll', startMusic);

    // Try to auto-play immediately (will work if user has interacted before)
    setTimeout(() => {
        playMusic();
    }, 500);
}


// ==========================================
// FLOATING HEARTS BACKGROUND
// ==========================================
function createFloatingHearts() {
    const heartsContainer = document.getElementById('floatingHearts');
    const heartEmojis = ['💖', '💕', '💗', '💝', '💞', '🌹', '💐'];

    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';

        heartsContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 500);
}

// ==========================================
// LOVE COUNTER - Days/Hours/Minutes/Seconds
// ==========================================
function updateLoveCounter() {
    // Set your special date here (Valentine's Day 2026)
    const valentineDay = new Date('2026-02-14T00:00:00');
    const now = new Date();

    // Calculate time since Valentine's Day (or until if in the future)
    const timeDiff = Math.abs(now - valentineDay);

    const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);

    // Animate counter
    animateCounter('daysCounter', days);
    animateCounter('hoursCounter', hours);
    animateCounter('minutesCounter', minutes);
    animateCounter('secondsCounter', seconds);
}

function animateCounter(elementId, targetValue) {
    const element = document.getElementById(elementId);
    const currentValue = parseInt(element.textContent) || 0;

    if (currentValue !== targetValue) {
        element.textContent = targetValue;
        element.style.transform = 'scale(1.2)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 300);
    }
}

// ==========================================
// ENVELOPE INTERACTION
// ==========================================
function initializeEnvelope() {
    const envelope = document.getElementById('envelope');
    const button = document.getElementById('openEnvelope');
    const buttonText = document.getElementById('envelopeText');
    let isOpen = false;
    let isAnimating = false;

    button.addEventListener('click', () => {
        // Prevent multiple clicks during animation
        if (isAnimating) return;

        isAnimating = true;

        if (!isOpen) {
            // Opening animation
            envelope.classList.remove('closing');
            envelope.classList.add('open');

            // Update button with slight delay for better UX
            setTimeout(() => {
                buttonText.textContent = 'Tutup Amplop';
                button.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 200);
            }, 300);

            isOpen = true;

            // Add celebration effect
            createHeartBurst();

            // Animation complete
            setTimeout(() => {
                isAnimating = false;
            }, 1200);

        } else {
            // Closing animation
            envelope.classList.add('closing');

            // Remove open class after a brief delay for smooth transition
            setTimeout(() => {
                envelope.classList.remove('open');

                // Update button
                buttonText.textContent = 'Buka Amplop';
                button.style.transform = 'scale(1.1)';
                setTimeout(() => {
                    button.style.transform = 'scale(1)';
                }, 200);

                // Remove closing class
                setTimeout(() => {
                    envelope.classList.remove('closing');
                    isAnimating = false;
                }, 100);
            }, 100);

            isOpen = false;
        }
    });
}

function createHeartBurst() {
    const colors = ['💖', '💕', '💗', '💝', '💞'];
    const button = document.getElementById('openEnvelope');
    const rect = button.getBoundingClientRect();

    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.textContent = colors[Math.floor(Math.random() * colors.length)];
        heart.style.position = 'fixed';
        heart.style.left = rect.left + rect.width / 2 + 'px';
        heart.style.top = rect.top + 'px';
        heart.style.fontSize = '2rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.transition = 'all 1s ease-out';

        document.body.appendChild(heart);

        setTimeout(() => {
            const angle = (Math.PI * 2 * i) / 15;
            const distance = 100 + Math.random() * 100;
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            heart.style.transform = `translate(${x}px, ${y}px) scale(0)`;
            heart.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 1100);
    }
}

// ==========================================
// MEMORY GALLERY - FLIP CARDS & LIGHTBOX
// ==========================================

// Gallery data
const galleryData = [
    {
        image: './images/memory1.jpg',
        title: 'Awal Segalanya ✨',
        caption: 'Hari dimana takdir mempertemukan kita... Momen yang tak akan pernah terlupakan.'
    },
    {
        image: './images/memory2.jpg',
        title: 'Kebahagiaan Bersama 💖',
        caption: 'Tawa dan senyum yang tak pernah pudar... Setiap detik bersamamu adalah kebahagiaan.'
    },
    {
        image: './images/memory3.jpg',
        title: 'Menjelajah Dunia 🗺️',
        caption: 'Setiap perjalanan adalah cerita baru... Bersama kita ciptakan kenangan indah.'
    },
    {
        image: './images/memory4.jpg',
        title: 'Selamanya Bersamamu 💞',
        caption: 'Cinta yang tak akan pernah padam... Untuk selamanya dan selamanya.'
    }
];

let currentLightboxIndex = 0;

function initializeGallery() {
    const galleryCards = document.querySelectorAll('.gallery-card');

    galleryCards.forEach(card => {
        // Flip card on click (only if not clicking on view button)
        card.addEventListener('click', (e) => {
            // Don't flip if clicking on the view button
            if (!e.target.closest('.view-full-btn')) {
                card.classList.toggle('flipped');

                // Add sparkle effect
                if (card.classList.contains('flipped')) {
                    createSparkles(card);
                }
            }
        });
    });
}

function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const sparkles = ['✨', '⭐', '🌟', '💫'];

    for (let i = 0; i < 8; i++) {
        const sparkle = document.createElement('div');
        sparkle.textContent = sparkles[Math.floor(Math.random() * sparkles.length)];
        sparkle.style.position = 'fixed';
        sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
        sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '9999';
        sparkle.style.transition = 'all 1s ease-out';

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.style.transform = `translateY(-50px) scale(0)`;
            sparkle.style.opacity = '0';
        }, 50);

        setTimeout(() => {
            sparkle.remove();
        }, 1100);
    }
}

// Lightbox functions
function openLightbox(index) {
    currentLightboxIndex = index;
    const modal = document.getElementById('lightboxModal');
    const image = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');

    // Set image and caption
    image.src = galleryData[index].image;
    caption.innerHTML = `<strong>${galleryData[index].title}</strong><br>${galleryData[index].caption}`;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Stop event propagation
    event.stopPropagation();
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function navigateLightbox(direction) {
    currentLightboxIndex += direction;

    // Loop around
    if (currentLightboxIndex < 0) {
        currentLightboxIndex = galleryData.length - 1;
    } else if (currentLightboxIndex >= galleryData.length) {
        currentLightboxIndex = 0;
    }

    const image = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');

    // Fade out
    image.style.opacity = '0';

    setTimeout(() => {
        image.src = galleryData[currentLightboxIndex].image;
        caption.innerHTML = `<strong>${galleryData[currentLightboxIndex].title}</strong><br>${galleryData[currentLightboxIndex].caption}`;

        // Fade in
        image.style.opacity = '1';
    }, 150);
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('lightboxModal');
    if (modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            navigateLightbox(-1);
        } else if (e.key === 'ArrowRight') {
            navigateLightbox(1);
        }
    }
});


// ==========================================
// LOVE QUIZ
// ==========================================
function showAnswer(answer) {
    const resultDiv = document.getElementById('quizResult');
    const answers = {
        smile: {
            text: '😊 Aww, senyumanmu memang menawan! Senyumanmu bisa mencerahkan hari tergelapku. Terima kasih sudah selalu tersenyum untukku! 💕',
            emoji: '😊'
        },
        personality: {
            text: '✨ Kepribadianmu luar biasa! Kamu unik, istimewa, dan sempurna dengan caramu sendiri. Aku sangat beruntung mengenalmu! 💖',
            emoji: '✨'
        },
        everything: {
            text: '💖 YES! Semuanya tentang dirimu sempurna! Dari senyumanmu, kepribadianmu, hingga cara kamu peduli. Kamu adalah segalanya bagiku! 💞',
            emoji: '💖'
        },
        heart: {
            text: '💕 Hatimu yang tulus adalah hal terindah! Kebaikanmu, kepedulianmu, dan cintamu membuat dunia ini lebih indah. I love you! 💝',
            emoji: '💕'
        }
    };

    const selectedAnswer = answers[answer];
    resultDiv.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">${selectedAnswer.emoji}</div>
        <p>${selectedAnswer.text}</p>
    `;
    resultDiv.classList.add('show');

    // Scroll to result
    setTimeout(() => {
        resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);

    // Create celebration
    createHeartBurst();
}

// ==========================================
// INTERACTIVE HEARTS CANVAS
// ==========================================
function initializeHeartsCanvas() {
    const canvas = document.getElementById('heartsCanvas');
    const counter = document.getElementById('heartsCount');
    let heartCount = 0;

    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        createClickHeart(x, y, canvas);
        heartCount++;
        counter.textContent = heartCount;

        // Animate counter
        counter.style.transform = 'scale(1.3)';
        setTimeout(() => {
            counter.style.transform = 'scale(1)';
        }, 200);
    });
}

function createClickHeart(x, y, container) {
    const hearts = ['💖', '💕', '💗', '💝', '💞', '❤️', '🧡', '💛', '💚', '💙', '💜'];
    const heart = document.createElement('div');
    heart.className = 'click-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = x + 'px';
    heart.style.top = y + 'px';

    // Random direction
    const angle = Math.random() * Math.PI * 2;
    const distance = 50 + Math.random() * 100;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    heart.style.setProperty('--tx', tx + 'px');
    heart.style.setProperty('--ty', ty + 'px');

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 2000);
}

// ==========================================
// SMOOTH SCROLL
// ==========================================
function scrollToLoveLetter() {
    const loveLetterSection = document.getElementById('loveLetter');
    loveLetterSection.scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index > 0) { // Skip hero section
            section.style.opacity = '0';
            section.style.transform = 'translateY(50px)';
            section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(section);
        }
    });
}

// ==========================================
// CURSOR TRAIL HEARTS (BONUS FEATURE)
// ==========================================
let cursorHeartTimeout;
function createCursorHeart(e) {
    clearTimeout(cursorHeartTimeout);
    cursorHeartTimeout = setTimeout(() => {
        const heart = document.createElement('div');
        heart.textContent = '💕';
        heart.style.position = 'fixed';
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '1rem';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        heart.style.opacity = '0';
        heart.style.transition = 'all 1s ease-out';
        heart.style.transform = 'translate(-50%, -50%)';

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.style.opacity = '1';
            heart.style.transform = 'translate(-50%, -100px) scale(1.5)';
        }, 10);

        setTimeout(() => {
            heart.style.opacity = '0';
        }, 500);

        setTimeout(() => {
            heart.remove();
        }, 1100);
    }, 100);
}

// Add cursor trail on mouse move (optional - can be disabled if too much)
// document.addEventListener('mousemove', createCursorHeart);

// ==========================================
// INITIALIZE ALL FEATURES
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Hide loading screen after a delay
    setTimeout(() => {
        const loadingScreen = document.getElementById('loadingScreen');
        loadingScreen.classList.add('hidden');

        // Remove from DOM after transition
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 800);
    }, 2000); // Show loading for 2 seconds

    // Initialize all interactive features
    initializeMusic();
    createFloatingHearts();
    initializeEnvelope();
    initializeGallery();
    initializeHeartsCanvas();
    initializeScrollAnimations();

    // Start love counter
    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);

    // Add entrance animations
    const hero = document.querySelector('.hero');
    hero.style.opacity = '0';
    setTimeout(() => {
        hero.style.transition = 'opacity 1s ease';
        hero.style.opacity = '1';
    }, 100);

    console.log('💖 Happy Valentine\'s Day! Website loaded successfully! 💖');
});

// ==========================================
// EASTER EGG - KONAMI CODE
// ==========================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    // Create massive heart explosion!
    const body = document.body;
    const hearts = ['💖', '💕', '💗', '💝', '💞', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = '-50px';
            heart.style.fontSize = (Math.random() * 3 + 1) + 'rem';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.style.transition = 'all 3s ease-out';

            body.appendChild(heart);

            setTimeout(() => {
                heart.style.top = window.innerHeight + 'px';
                heart.style.transform = `rotate(${Math.random() * 720 - 360}deg)`;
            }, 50);

            setTimeout(() => {
                heart.remove();
            }, 3100);
        }, i * 50);
    }

    alert('💖 SUPER LOVE MODE ACTIVATED! 💖');
}
