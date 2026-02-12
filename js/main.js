// --------------------------------------------------------------------
// A Step-by-Step Love Story - For Henaan
// --------------------------------------------------------------------
// This script creates an intimate, scroll-driven story where each
// scroll reveals a new image and a new message.
// --------------------------------------------------------------------

// --------------------------------------------------------------------
// 0. CONFIGURATION
// --------------------------------------------------------------------
// IMPORTANT: Add your photo paths and messages here.
// The site will automatically build itself based on this array.
const memories = [
    { src: 'images/1.jpg', message: 'It started, as the best things do, with a simple hello.' },
    { src: 'images/2.jpg', message: 'And a smile that could light up any room.' },
    { src: 'images/3.jpg', message: 'Soon, every moment started to feel a little more colorful.' },
    { src: 'images/4.jpg', message: 'And adventures felt a lot less lonely.' },
    { src: 'images/5.jpg', message: 'We found our own rhythm.' },
    { src: 'images/6.jpg', message: 'And learned that home isn\'t a place...' },
    { src: 'images/7.jpg', message: '...it\'s a feeling.' },
    { src: 'images/8.jpg', message: 'Through quiet days...' },
    { src: 'images/9.jpg', message: '...and loud, unforgettable nights.' },
    { src: 'images/10.jpg', message: 'Every memory we built became a treasure.' },
    { src: 'images/11.jpg', message: 'Each one a reason to be grateful.' },
    { src: 'images/12.jpg', message: 'A reason to look forward to tomorrow.' },
    { src: 'images/13.jpg', message: 'Because with you...' },
    { src: 'images/14.jpg', message: '...even the ordinary feels extraordinary.' },
    { src: 'images/15.jpg', message: 'And my world is a much better place.' },
];

// --------------------------------------------------------------------
// 1. SETUP & INITIALIZATION
// --------------------------------------------------------------------
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector('#particle-canvas'),
    alpha: true,
});
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// --- Smooth Scrolling (Lenis) ---
const lenis = new Lenis();
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// --- Dynamically build story sections ---
const storyContainer = document.getElementById('story-container');
const finalScene = document.getElementById('final-scene');

memories.forEach((mem, i) => {
    const section = document.createElement('section');
    section.className = 'story-section';
    section.id = `memory-${i}`;

    section.innerHTML = `
        <div class="image-container">
            <img src="${mem.src}" alt="Memory ${i + 1}">
        </div>
        <p class="message">${mem.message}</p>
    `;

    storyContainer.insertBefore(section, finalScene);
});


// --------------------------------------------------------------------
// 2. DECORATIVE PARTICLES (THREE.JS)
// --------------------------------------------------------------------
const particles = new THREE.Group();
const heartShape = new THREE.Shape();
heartShape.moveTo(0.25, 0.25);
heartShape.bezierCurveTo(0.25, 0.25, 0.2, 0, 0, 0);
heartShape.bezierCurveTo(-0.3, 0, -0.3, 0.35, -0.3, 0.35);
heartShape.bezierCurveTo(-0.3, 0.55, -0.1, 0.77, 0.25, 0.95);
heartShape.bezierCurveTo(0.6, 0.77, 0.8, 0.55, 0.8, 0.35);
heartShape.bezierCurveTo(0.8, 0.35, 0.8, 0, 0.5, 0);
heartShape.bezierCurveTo(0.35, 0, 0.25, 0.25, 0.25, 0.25);
const heartGeo = new THREE.ShapeGeometry(heartShape, 12);

for (let i = 0; i < 30; i++) {
    // Soft luxury pink palette
    const colors = [0xf4c6c6, 0xe5a5a5, 0xfce8e8]; // Blush, rose, very soft pink
    const material = new THREE.MeshBasicMaterial({
        color: colors[Math.floor(Math.random() * colors.length)],
        transparent: true,
        opacity: Math.random() * 0.25 + 0.15 // More subtle, softer
    });
    const heart = new THREE.Mesh(heartGeo, material);
    heart.position.set(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20
    );
    heart.rotation.z = Math.PI;
    heart.scale.set(0.3, 0.3, 0.3);
    particles.add(heart);
}
scene.add(particles);


// --------------------------------------------------------------------
// 3. SCROLL ANIMATIONS (GSAP)
// --------------------------------------------------------------------
gsap.registerPlugin(ScrollTrigger);

// Animate opening scene
gsap.from('.opening-message', {
    scrollTrigger: {
        trigger: '#opening-scene',
        start: 'top center',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.95,
    duration: 1.5,
    ease: 'power3.out'
});

// Set initial states
gsap.set('.message', { opacity: 0, y: 20 });
gsap.set('.image-container img', { opacity: 0, scale: 1.1 });

// Animate each memory section
document.querySelectorAll('.story-section:not(#final-scene)').forEach((section, i) => {
    const img = section.querySelector('img');
    const msg = section.querySelector('.message');

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: 'top 50%',
            end: 'bottom 50%',
            toggleActions: 'play reverse play reverse',
            // markers: true, // Uncomment for debugging
        }
    });

    tl.to(img, { opacity: 1, scale: 1, duration: 1.5, ease: 'power3.out' })
        .to(msg, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=1');
});


// --------------------------------------------------------------------
// 4. FINAL SCENE ANIMATION & INTERACTIVITY
// --------------------------------------------------------------------
const finalTl = gsap.timeline({
    scrollTrigger: {
        trigger: '#final-scene',
        start: 'top 20%',
        end: 'bottom bottom',
        // markers: true,
    }
});

// Staggered reveal of the final message
finalTl.staggerTo('.final-text', 0.5, { opacity: 1, ease: 'power2.inOut' }, 2)
    .to('#button-container', { opacity: 1, duration: 1, ease: 'power3.out' }, '-=1');


// --- Button Interactivity ---
const buttonContainer = document.getElementById('button-container');
const messageContainer = document.querySelector('.final-message-container');
const yesBtn = document.getElementById('yes-button');
const noBtn = document.getElementById('no-button');
const yesResponse = document.getElementById('yes-response');
const noResponse = document.getElementById('no-response');

// Create floating hearts animation
function createFloatingHearts() {
    const colors = ['#f4c6c6', '#e5a5a5', '#fce8e8', '#d4af7a'];
    const heartCount = 30;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heart.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
        heart.style.filter = `hue-rotate(${Math.random() * 30}deg)`;
        document.body.appendChild(heart);

        // Remove after animation
        setTimeout(() => heart.remove(), 4000);
    }
}

function showResponse(responseEl, isYes = false) {
    const timeline = gsap.timeline();

    timeline
        .to([messageContainer, buttonContainer], {
            opacity: 0,
            scale: 0.95,
            duration: 0.8,
            ease: 'power2.in'
        })
        .set([messageContainer, buttonContainer], { display: 'none' })
        .call(() => {
            if (isYes) {
                createFloatingHearts();
            }
        })
        .to(responseEl, {
            opacity: 1,
            scale: 1,
            duration: 1.2,
            ease: 'power3.out'
        }, '+=0.3');
}

yesBtn.addEventListener('click', () => showResponse(yesResponse, true));
noBtn.addEventListener('click', () => showResponse(noResponse, false));


// --------------------------------------------------------------------
// 5. RENDER LOOP
// --------------------------------------------------------------------
function animate() {
    requestAnimationFrame(animate);

    // Add subtle idle animations to particles
    particles.children.forEach(p => {
        p.rotation.y += 0.005;
        p.position.y += 0.01;
        if (p.position.y > 10) p.position.y = -10;
    });

    renderer.render(scene, camera);
}
animate();

// Handle window resizing
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
