/*==================== THREE.JS 3D BACKGROUND ENGINE (ADVANCED DIGITAL UNIVERSE) ====================*/
;(function() {
    const canvas = document.getElementById("three-bg-canvas");
    if (!canvas) return;

    if (typeof THREE === 'undefined') return;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Group to hold all 3D components
    const group = new THREE.Group();
    scene.add(group);

    // 1. Digital Perspective Matrix Grid at the bottom
    const gridHelper = new THREE.GridHelper(140, 70, 0x6366f1, 0x3b3b4f);
    gridHelper.position.y = -9;
    gridHelper.position.z = -5;
    gridHelper.rotation.x = 0.05;
    scene.add(gridHelper);


    // 3. Floating Neon Outlined Code Cubes
    const cubes = [];
    const cubeMat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        wireframe: true,
        transparent: true,
        opacity: 0.12
    });
    
    for (let i = 0; i < 4; i++) {
        const size = 1.2 + Math.random() * 1.5;
        const cube = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), cubeMat);
        cube.position.set(
            (Math.random() - 0.5) * 25,
            (Math.random() - 0.5) * 15,
            -12 - Math.random() * 5
        );
        cube.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        group.add(cube);
        cubes.push({
            mesh: cube,
            rotSpeedX: 0.005 * (i + 1),
            rotSpeedY: 0.003 * (i + 1),
            floatSpeed: 0.004 * (i + 1),
            floatDir: Math.random() > 0.5 ? 1 : -1
        });
    }

    // ==================== 3D FLOATING AI/ML SYMBOLS & EMOJIS ====================
    // Text canvas helper to generate high-res textures
    function createTextTexture(text, isEmoji = false) {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 256;
        tempCanvas.height = 256;
        const tempCtx = tempCanvas.getContext('2d');
        
        tempCtx.clearRect(0, 0, 256, 256);
        
        if (isEmoji) {
            tempCtx.font = '120px "Outfit", sans-serif';
            tempCtx.textAlign = 'center';
            tempCtx.textBaseline = 'middle';
            tempCtx.fillText(text, 128, 128);
        } else {
            // Neon glowing cyber math symbols
            tempCtx.font = 'bold 36px monospace';
            tempCtx.fillStyle = '#6366f1';
            tempCtx.shadowColor = '#6366f1';
            tempCtx.shadowBlur = 12;
            tempCtx.textAlign = 'center';
            tempCtx.textBaseline = 'middle';
            tempCtx.fillText(text, 128, 128);
        }
        
        const tex = new THREE.CanvasTexture(tempCanvas);
        return tex;
    }

    const floatingElements = [];
    const aiEmojis = ['🧠', '🤖', '💻', '📊', '⚡', '⚙️', '🧬', '🖥️', '📡', '💡'];
    const mlSymbols = [
        'y=σ(Wx+b)', 'ReLU', 'SGD', 'CNN', 'LLM', 'f(x)', '∇L', 'ŷ', 'RNN',
        'PyTorch', 'Tensor', 'Backprop', 'Weights', 'Bias', 'Loss', 'Epochs'
    ];

    // Create Emoji Sprites
    aiEmojis.forEach((emoji, i) => {
        const texture = createTextTexture(emoji, true);
        const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.16 });
        const sprite = new THREE.Sprite(spriteMat);
        
        // Scatter in space
        sprite.position.set(
            (Math.random() - 0.5) * 28,
            (Math.random() - 0.5) * 18,
            -8 - Math.random() * 6
        );
        const scale = 1.0 + Math.random() * 0.8;
        sprite.scale.set(scale, scale, 1);
        group.add(sprite);

        floatingElements.push({
            mesh: sprite,
            floatSpeed: 0.003 + Math.random() * 0.003,
            floatOffset: Math.random() * Math.PI * 2,
            type: 'emoji'
        });
    });

    // Create ML Symbol Sprites
    mlSymbols.forEach((sym, i) => {
        const texture = createTextTexture(sym, false);
        const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, opacity: 0.22 });
        const sprite = new THREE.Sprite(spriteMat);
        
        sprite.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20,
            -10 - Math.random() * 5
        );
        sprite.scale.set(3.5, 3.5, 1);
        group.add(sprite);

        floatingElements.push({
            mesh: sprite,
            floatSpeed: 0.002 + Math.random() * 0.003,
            floatOffset: Math.random() * Math.PI * 2,
            type: 'symbol'
        });
    });

    // 4. AI Constellation Node Particles with Physics offsets
    const maxParticles = 160;
    const particlePositions = new Float32Array(maxParticles * 3);
    const particleData = [];

    // Scatter nodes in space
    for (let i = 0; i < maxParticles; i++) {
        const x = (Math.random() - 0.5) * 32;
        const y = (Math.random() - 0.5) * 22;
        const z = (Math.random() - 0.5) * 22 - 6;

        particlePositions[i * 3] = x;
        particlePositions[i * 3 + 1] = y;
        particlePositions[i * 3 + 2] = z;

        particleData.push({
            baseX: x,
            baseY: y,
            baseZ: z,
            // current offset speed
            vx: (Math.random() - 0.5) * 0.015,
            vy: (Math.random() - 0.5) * 0.015,
            vz: (Math.random() - 0.5) * 0.015,
            // spring offsets
            offsetX: 0,
            offsetY: 0,
            offsetZ: 0
        });
    }

    const particlesGeom = new THREE.BufferGeometry();
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    const particlesMat = new THREE.PointsMaterial({
        size: 0.16,
        color: 0x6366f1,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true
    });

    const nodePoints = new THREE.Points(particlesGeom, particlesMat);
    group.add(nodePoints);

    // 5. Proximity Connection Lines
    const maxConnections = maxParticles * 5;
    const linePositions = new Float32Array(maxConnections * 2 * 3);
    const lineColors = new Float32Array(maxConnections * 2 * 3);

    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeom.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const lineMat = new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending
    });

    const connectionsLines = new THREE.LineSegments(lineGeom, lineMat);
    group.add(connectionsLines);

    camera.position.z = 10;

    // Mouse coordinates tracking relative to 3D space projection
    let mouseX = 0;
    let mouseY = 0;
    let projMouseX = 0;
    let projMouseY = 0;

    window.addEventListener("mousemove", e => {
        mouseX = (e.clientX / window.innerWidth) - 0.5;
        mouseY = (e.clientY / window.innerHeight) - 0.5;
        // Project mouse coordinates roughly onto the 3D plane at z=-6
        projMouseX = mouseX * 36;
        projMouseY = -mouseY * 26;
    });

    // Handle Window Resize
    window.addEventListener("resize", () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    let frame = 0;

    // Animation Loop
    function animate() {
        requestAnimationFrame(animate);
        frame += 0.015;

        const positions = particlesGeom.attributes.position.array;
        const linePos = lineGeom.attributes.position.array;
        const lineCol = lineGeom.attributes.color.array;


        // 2. Rotate and float the Neon Code Cubes
        cubes.forEach(c => {
            c.mesh.rotation.x += c.rotSpeedX;
            c.mesh.rotation.y += c.rotSpeedY;
            c.mesh.position.y += c.floatSpeed * c.floatDir;
            
            // reverse direction if limits are crossed
            if (Math.abs(c.mesh.position.y) > 12) c.floatDir *= -1;
        });

        // 3. Float the AI Emojis and ML Symbols
        floatingElements.forEach(el => {
            el.mesh.position.y += Math.sin(frame + el.floatOffset) * el.floatSpeed;
            // Add subtle tilt variation to symbols
            if (el.type === 'symbol') {
                el.mesh.material.opacity = 0.22 + Math.sin(frame * 0.5 + el.floatOffset) * 0.05;
            }
        });

        // 3. Constellation Node Physics (Proximity repulsion + Spring back)
        for (let i = 0; i < maxParticles; i++) {
            const data = particleData[i];

            // base orbit drift
            data.baseX += data.vx;
            data.baseY += data.vy;
            data.baseZ += data.vz;

            // bounce limits
            if (Math.abs(data.baseX) > 20) data.vx *= -1;
            if (Math.abs(data.baseY) > 14) data.vy *= -1;
            if (data.baseZ > 2 || data.baseZ < -18) data.vz *= -1;

            // calculate distance to cursor coordinates
            const dx = data.baseX + data.offsetX - projMouseX;
            const dy = data.baseY + data.offsetY - projMouseY;
            const distToMouse = Math.sqrt(dx * dx + dy * dy);

            // Repulsion force threshold
            const repelRange = 6.0;
            if (distToMouse < repelRange) {
                const force = (repelRange - distToMouse) / repelRange;
                const angle = Math.atan2(dy, dx);
                // Push offset away
                data.offsetX += Math.cos(angle) * force * 0.35;
                data.offsetY += Math.sin(angle) * force * 0.35;
            } else {
                // spring back offset to zero (90% damping)
                data.offsetX *= 0.9;
                data.offsetY *= 0.9;
            }

            // update render positions array
            positions[i * 3] = data.baseX + data.offsetX;
            positions[i * 3 + 1] = data.baseY + data.offsetY;
            positions[i * 3 + 2] = data.baseZ;
        }
        particlesGeom.attributes.position.needsUpdate = true;

        // 4. Draw connecting lines dynamically based on node distance
        let lineIdx = 0;
        const connectDist = 5.2;

        for (let i = 0; i < maxParticles; i++) {
            const x1 = positions[i * 3];
            const y1 = positions[i * 3 + 1];
            const z1 = positions[i * 3 + 2];

            for (let j = i + 1; j < maxParticles; j++) {
                const x2 = positions[j * 3];
                const y2 = positions[j * 3 + 1];
                const z2 = positions[j * 3 + 2];

                const dx = x1 - x2;
                const dy = y1 - y2;
                const dz = z1 - z2;
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < connectDist) {
                    // Set vertices
                    linePos[lineIdx * 3] = x1;
                    linePos[lineIdx * 3 + 1] = y1;
                    linePos[lineIdx * 3 + 2] = z1;

                    linePos[lineIdx * 3 + 3] = x2;
                    linePos[lineIdx * 3 + 4] = y2;
                    linePos[lineIdx * 3 + 5] = z2;

                    const alpha = 1.0 - (dist / connectDist);
                    
                    // Node 1 color (glow pulse)
                    lineCol[lineIdx * 3] = 0.38 * alpha; // R
                    lineCol[lineIdx * 3 + 1] = 0.4 * alpha; // G
                    lineCol[lineIdx * 3 + 2] = 0.94 * alpha; // B

                    // Node 2 color
                    lineCol[lineIdx * 3 + 3] = 0.65 * alpha; // R
                    lineCol[lineIdx * 3 + 4] = 0.33 * alpha; // G
                    lineCol[lineIdx * 3 + 5] = 0.96 * alpha; // B

                    lineIdx += 2;
                }
            }
        }

        lineGeom.attributes.position.needsUpdate = true;
        lineGeom.attributes.color.needsUpdate = true;
        lineGeom.setDrawRange(0, lineIdx);

        // Smooth camera tilt parallax panning
        group.rotation.y += (mouseX * 0.18 - group.rotation.y) * 0.05;
        group.rotation.x += (mouseY * 0.18 - group.rotation.x) * 0.05;

        renderer.render(scene, camera);
    }
    animate();
})();

/*==================== MENU SHOW Y HIDDEN ====================*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')


/*===== MENU SHOW =====*/
/* Validate if constant exists */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/*===== MENU HIDDEN =====*/
/* Validate if constant exists */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*==================== REMOVE MENU MOBILE ====================*/
const navLink = document.querySelectorAll('.nav__link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu')
    // When we click on each nav__link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*==================== ACCORDION SKILLS ====================*/
const skillsContent = document.getElementsByClassName('skills__content'),
      skillsHeader = document.querySelectorAll('.skills__header')

function toggleSkills(){
    let itemClass = this.parentNode.className
    
    for(i = 0; i < skillsContent.length; i++){
        skillsContent[i].className = 'skills__content skills__close'
    }
    if(itemClass === 'skills__content skills__close'){
        this.parentNode.className = 'skills__content skills__open'
    }
}

skillsHeader.forEach((el) => {
    el.addEventListener('click', toggleSkills)
})

/*==================== QUALIFICATION TABS ====================*/
const tabs = document.querySelectorAll('[data-target]'),
tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.target)
        
        tabContents.forEach(tabContent => {
            tabContent.classList.remove('qualification__active')
        })
        target.classList.add('qualification__active')
        
        tabs.forEach(tab => {
            tab.classList.remove('qualification__active')
        })
        tab.classList.add('qualification__active')
    })
})

/*==================== SERVICES MODAL ====================*/
const modalViews = document.querySelectorAll('.services__modal'),
      modalBtns = document.querySelectorAll('.services__button'),
      modalCloses = document.querySelectorAll('.services__modal-close')

let modal = function(modalClick){
    modalViews[modalClick].classList.add('active-modal')
}

modalBtns.forEach((modalBtn, i) => {
    modalBtn.addEventListener('click', () => {
        modal(i)
    })
})

modalCloses.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove('active-modal')
        })
    })
})

/*==================== PORTFOLIO SWIPER  ====================*/
let swiperPortfolio = new Swiper('.portfolio__container', {
    cssMode: true,
    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
})

/*==================== TESTIMONIAL ====================*/
let swiperTestimonial = new Swiper('.testimonial__container', {
    loop: true,
    grabCursor: true,
    spaceBetween: 48,

    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },
    breakpoints: {
        568: {
            slidesPerView: 2,
        },
    }
})


/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

document.addEventListener("DOMContentLoaded", () => {
    const githubStarsElements = document.querySelectorAll(".github-stars");
    const fetched = {}; // cache repo -> starCount

    githubStarsElements.forEach(element => {
        const repo = element.getAttribute("data-repo");
        const starsCountElement = element.querySelector(".stars-count");
        if (!repo || !starsCountElement) return;

        // Check sessionStorage cache first
        const cached = sessionStorage.getItem(`gh_stars_${repo}`);
        if (cached !== null) {
            starsCountElement.textContent = cached;
            return;
        }

        // If already fetching this repo, wait
        if (fetched[repo] !== undefined) {
            if (fetched[repo] === 'pending') {
                // Will be updated when fetch resolves
                element.setAttribute('data-waiting', 'true');
            } else {
                starsCountElement.textContent = fetched[repo];
            }
            return;
        }

        fetched[repo] = 'pending';
        starsCountElement.textContent = '…';

        fetch(`https://api.github.com/repos/${repo}`, {
            headers: { 'Accept': 'application/vnd.github.v3+json' }
        })
        .then(res => {
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            return res.json();
        })
        .then(data => {
            const count = data.stargazers_count ?? 0;
            fetched[repo] = count;
            sessionStorage.setItem(`gh_stars_${repo}`, count);
            // Update all elements waiting on this repo
            document.querySelectorAll(`.github-stars[data-repo="${repo}"] .stars-count`).forEach(el => {
                el.textContent = count;
            });
        })
        .catch(() => {
            fetched[repo] = '–';
            document.querySelectorAll(`.github-stars[data-repo="${repo}"] .stars-count`).forEach(el => {
                el.textContent = '–';
            });
        });
    });
});

/*==================== GITHUB PROFILE STATS CARD ====================*/
document.addEventListener("DOMContentLoaded", () => {
    const USERNAME = 'sanhith30';
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

    // Animate a number counting up
    function countUp(id, target) {
        const el = document.getElementById(id);
        if (!el || isNaN(target)) return;
        let start = 0;
        const step = Math.ceil(target / 40);
        const timer = setInterval(() => {
            start = Math.min(start + step, target);
            el.textContent = start;
            if (start >= target) clearInterval(timer);
        }, 30);
    }

    // Animate contribution bar to a % when card scrolls into view
    function animateBar(pct) {
        const fill = document.getElementById('gh-contrib-fill');
        if (!fill) return;
        setTimeout(() => { fill.style.width = pct + '%'; }, 400);
    }

    // Fetch user profile
    fetch(`https://api.github.com/users/${USERNAME}`, {
        headers: { 'Accept': 'application/vnd.github.v3+json' }
    })
    .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
    .then(user => {
        countUp('gh-repos',     user.public_repos  ?? 0);
        countUp('gh-followers', user.followers      ?? 0);
        countUp('gh-following', user.following      ?? 0);
        animateBar(Math.min(100, (user.public_repos / 50) * 100));

        // Also fetch all repos to count total stars
        return fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, {
            headers: { 'Accept': 'application/vnd.github.v3+json' }
        });
    })
    .then(r => r.json())
    .then(repos => {
        if (!Array.isArray(repos)) return;
        const totalStars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        countUp('gh-stars', totalStars);
    })
    .catch(() => {
        // No API access (local file:// or rate limit) — show dashes gracefully
            ['gh-repos', 'gh-stars', 'gh-followers', 'gh-following'].forEach(id => set(id, '–'));
        animateBar(72); // show a representative bar
    });
});

/*==================== CERTIFICATIONS TAB FILTER ====================*/
function initCertFilter() {
    const tabBtns = document.querySelectorAll(".cert-tab-btn");
    const certCards = document.querySelectorAll(".certs-grid .cert-card");

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove("active"));
            // Add active class to clicked button
            btn.classList.add("active");

            const filterValue = btn.getAttribute("data-filter");

            certCards.forEach(card => {
                const cardCategories = card.getAttribute("data-category") || "";
                
                if (filterValue === "all" || cardCategories.split(" ").includes(filterValue)) {
                    card.style.display = "flex";
                    // Trigger reflow for transition
                    void card.offsetWidth;
                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";
                } else {
                    card.style.opacity = "0";
                    card.style.transform = "scale(0.85)";
                    // Wait for fade transition before hiding
                    setTimeout(() => {
                        const currentActiveFilter = document.querySelector(".cert-tab-btn.active")?.getAttribute("data-filter") || "all";
                        if (currentActiveFilter !== "all" && !cardCategories.split(" ").includes(currentActiveFilter)) {
                            card.style.display = "none";
                        }
                    }, 280);
                }
            });
        });
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCertFilter);
} else {
    initCertFilter();
}

/*==================== BACKGROUND SHAPES PARALLAX ====================*/
;(function() {
    const floatingShapes = document.querySelectorAll(".floating-shape");
    if (floatingShapes.length === 0) return;

    window.addEventListener("mousemove", e => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;
        
        const pctX = (mouseX / window.innerWidth) - 0.5;
        const pctY = (mouseY / window.innerHeight) - 0.5;
        
        floatingShapes.forEach((shape, i) => {
            const factor = (i + 1) * 35; // distinct depth multiplier
            shape.style.transform = `translate3d(${pctX * factor}px, ${pctY * factor}px, 0) rotate(${pctX * 25}deg)`;
        });
    });
})();

/*==================== CHANGE BACKGROUND HEADER ====================*/ 
function scrollHeader(){
    const nav = document.getElementById('header');
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader)

/*==================== SHOW SCROLL TOP ====================*/ 
function scrollTop(){
    let scrollTop = document.getElementById('scroll-top');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 200) scrollTop.classList.add('show-scroll'); else scrollTop.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollTop)

/*==================== DARK LIGHT THEME ====================*/ 
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'uil-sun'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})

/*==================== TYPED TEXT ANIMATION ====================*/
;(function() {
    const el = document.getElementById('typed-text');
    if (!el) return;

    const phrases = [
        'Data Scientist',
        'AI Engineer',
        'ML Enthusiast',
        'Problem Solver',
        'Python Developer',
    ];

    let phraseIdx = 0, charIdx = 0, isDeleting = false;
    const TYPE_SPEED = 90, DELETE_SPEED = 45, PAUSE_BETWEEN = 1800;

    function tick() {
        const current = phrases[phraseIdx];
        if (!isDeleting) {
            el.textContent = current.slice(0, ++charIdx);
            if (charIdx === current.length) {
                isDeleting = true;
                return setTimeout(tick, PAUSE_BETWEEN);
            }
        } else {
            el.textContent = current.slice(0, --charIdx);
            if (charIdx === 0) {
                isDeleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
            }
        }
        setTimeout(tick, isDeleting ? DELETE_SPEED : TYPE_SPEED);
    }
    setTimeout(tick, 600);
})();

/*==================== SCROLL REVEAL ANIMATIONS ====================*/
;(function() {
    const revealItems = document.querySelectorAll(
        '.mp-card, .cert-card, .skills__data, .qualification__data, ' +
        '.services__content, .project-card, .about__info div'
    );

    if (!('IntersectionObserver' in window)) {
        revealItems.forEach(el => el.classList.add('sr-visible'));
        return;
    }

    revealItems.forEach((el, i) => {
        el.classList.add('sr-hidden');
        el.style.transitionDelay = `${(i % 6) * 80}ms`;
    });

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('sr-hidden');
                entry.target.classList.add('sr-visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealItems.forEach(el => obs.observe(el));
})();

/*==================== MOUSE SPOTLIGHT / CARD GLOW ====================*/
;(function() {
    const glowCards = document.querySelectorAll('.mp-card, .cert-card');

    glowCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mx', `${x}px`);
            card.style.setProperty('--my', `${y}px`);
            card.classList.add('glow-active');
        });
        card.addEventListener('mouseleave', () => {
            card.classList.remove('glow-active');
        });
    });
})();

/*==================== 3D TILT ON HOVER (mp-card--accent) ====================*/
;(function() {
    const tiltCards = document.querySelectorAll('.mp-card--accent');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            card.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
})();

/*==================== CHAT WIDGET ====================*/
function toggleChat() {
    const widget = document.getElementById('chat-widget');
    widget.style.display = widget.style.display === 'flex' ? 'none' : 'flex';
    widget.style.flexDirection = 'column';
}

// Portfolio Knowledge Base - All data from the website
const portfolioData = {
    personal: {
        name: "Sanhith Thikkavarapu",
        title: "Data Science & AI Engineer",
        email: "sanhithreddy5131@gmail.com",
        location: ["Hyderabad, India", "Chennai, India"],
        github: "https://github.com/sanhith30",
        linkedin: "https://www.linkedin.com/in/sanhith30/",
        twitter: "https://twitter.com/Sanhithreddy30"
    },
    
    about: "With 6 months of experience in ML, I design, develop, and deploy cutting-edge AI solutions across MedTech, NLP, and Computer Vision domains. My work focuses on production-ready systems that deliver measurable impact.",
    
    experience: [
        {
            role: "Data Science Intern",
            company: "NUNC Systems",
            period: "Aug 2025 - Present",
            type: "Current"
        },
        {
            role: "Junior Data Analyst",
            company: "Pantech.AI",
            period: "May 2025 - Jul 2025",
            type: "Previous"
        }
    ],
    
    education: [
        {
            degree: "B.Tech - Computer Science Engineering",
            institution: "Saveetha School Of Engineering, Chennai",
            period: "2023 - 2027"
        }
    ],
    
    skills: {
        "Data Science & AI": ["Computer Vision", "Generative AI", "Natural Language Processing", "Signal Processing", "Probability & Statistics", "Data Analytics & Visualization"],
        "Programming": ["Python", "SQL", "C++/C", "Java"],
        "Computing": ["GPU & Distributed Computing", "Amazon Web Services", "Google Cloud Platform", "Microsoft Azure"],
        "Tools": ["Git", "GitHub"]
    },
    
    currentlyLearning: ["LangChain & LangGraph", "Multi-Agent Systems", "RAG Architectures", "MLOps & Model Deployment"],
    
    projects: [
        {
            name: "Oral Ulcer AI App",
            description: "Deep learning app that detects and classifies oral ulcers from images for early, accessible health screening",
            tech: ["Python", "TensorFlow", "Deep Learning", "OpenCV"],
            live: "https://sanhith30.github.io/Sanhith_PDD_app/",
            github: "https://github.com/Sanhith30/Sanhith_PDD_app",
            featured: true
        },
        {
            name: "Multi-Agent Chatbot",
            description: "LLM-orchestrated system where specialized agents collaborate to plan, retrieve, and respond to complex queries",
            tech: ["LangChain", "Python", "GPT-4", "Vector DB"],
            github: "https://github.com/Sanhith30/Multi-agent_chatbot",
            featured: true
        },
        {
            name: "House Price Prediction App",
            description: "Regression model deployed on Streamlit Cloud, providing real-time Hyderabad house price estimates",
            tech: ["Python", "Scikit-learn", "Streamlit", "Pandas"],
            live: "https://hyderabad-house-price.streamlit.app/",
            github: "https://github.com/Sanhith30/Hyderabad-House-Price-Prediction",
            featured: true
        },
        {
            name: "Blinkit Sales Data",
            description: "End-to-end analysis with Python, SQL, Power BI, and Excel to uncover sales insights",
            tech: ["Python", "SQL", "Power BI", "Excel"],
            github: "https://github.com/Sanhith30/Blinkit-Sales-Data",
            featured: true
        },
        {
            name: "Sunny AI Meeting Intelligence",
            description: "AI meeting assistant that transcribes, summarizes, and extracts action items from conversations in real time",
            tech: ["NLP", "Speech-to-Text", "Python", "LLM"],
            github: "https://github.com/Sanhith30/sunny-ai-meeting-intelligence",
            featured: true
        },
        {
            name: "RideSense AI Dashboard",
            description: "Interactive analytics dashboard surfacing Uber ride trends, demand patterns, and pricing insights",
            tech: ["Python", "Pandas", "Plotly", "Streamlit"],
            github: "https://github.com/Sanhith30/ridesense-ai-uber-analytics-dashboard",
            featured: true
        },
        {
            name: "Summarization Platform",
            description: "End-to-end NLP/LLM platform that condenses long documents into concise, accurate summaries",
            tech: ["NLP", "Transformers", "BART/T5", "Python"],
            github: "https://github.com/Sanhith30/summarization-platform",
            featured: true
        },
        {
            name: "Customer Churn Prediction",
            description: "Built ML models to predict customer churn using classification techniques",
            tech: ["Python", "Scikit-learn", "ML"],
            github: "https://github.com/Sanhith30/Data-Science-And-ML-Projects"
        },
        {
            name: "Netflix Recommendation System",
            description: "Built a movie recommendation engine using collaborative & content-based filtering",
            tech: ["Python", "ML", "Recommendation Systems"],
            github: "https://github.com/Sanhith30/netflix-recommendation-system"
        },
        {
            name: "Fake News Detection",
            description: "Developed an NLP pipeline with TF-IDF & ML models to classify fake vs. real news articles",
            tech: ["NLP", "Python", "TF-IDF", "ML"],
            github: "https://github.com/Sanhith30/Data-Science-And-ML-Projects"
        },
        {
            name: "Customer Segmentation",
            description: "Performed clustering (K-Means) on mall dataset to segment customers by income & spending patterns",
            tech: ["Python", "K-Means", "Clustering"],
            github: "https://github.com/Sanhith30/Data-Science-And-ML-Projects"
        },
        {
            name: "EDA on Meteorological Data",
            description: "Conducted exploratory data analysis on meteorological data to uncover patterns and trends",
            tech: ["Python", "Pandas", "Visualization"],
            github: "https://github.com/Sanhith30/EDA-on-Meteorological-Data"
        },
        {
            name: "Quora Duplicate Question Detection",
            description: "NLP project to detect duplicate questions using feature engineering & ML classifiers",
            tech: ["NLP", "Python", "ML"],
            github: "https://github.com/Sanhith30/Data-Science-And-ML-Projects"
        }
    ],
    
    stats: {
        experience: "1+ Year",
        projects: "12+",
        companies: "02"
    }
};

// Intelligent Question Matching
function findAnswer(question) {
    const q = question.toLowerCase();
    
    // Contact & Personal Info
    if (q.match(/\b(email|mail|contact|reach|message)\b/i)) {
        return `You can reach me at <a href="mailto:${portfolioData.personal.email}" style="color: var(--first-color);">${portfolioData.personal.email}</a> or use the contact form on this page!`;
    }
    
    if (q.match(/\b(linkedin|connect)\b/i)) {
        return `Connect with me on LinkedIn: <a href="${portfolioData.personal.linkedin}" target="_blank" style="color: var(--first-color);">linkedin.com/in/sanhith30</a>`;
    }
    
    if (q.match(/\b(github|code|repository|repos)\b/i)) {
        return `Check out my GitHub: <a href="${portfolioData.personal.github}" target="_blank" style="color: var(--first-color);">github.com/sanhith30</a> with ${portfolioData.stats.projects} projects!`;
    }
    
    if (q.match(/\b(location|where|based|from|live)\b/i)) {
        return `I'm based in ${portfolioData.personal.location.join(' and ')}.`;
    }
    
    if (q.match(/\b(resume|cv|download)\b/i)) {
        return `You can download my resume using the "Download Resume" button in the navigation or About section!`;
    }
    
    // Experience & Work
    if (q.match(/\b(work|job|experience|currently|current|working)\b/i)) {
        const current = portfolioData.experience[0];
        return `I'm currently working as a ${current.role} at ${current.company} (${current.period}). Previously, I was a Junior Data Analyst at Pantech.AI.`;
    }
    
    if (q.match(/\b(company|companies|employer)\b/i)) {
        const companies = portfolioData.experience.map(e => e.company).join(', ');
        return `I've worked at ${portfolioData.stats.companies} companies: ${companies}.`;
    }
    
    // Education
    if (q.match(/\b(education|degree|study|studying|college|university|student)\b/i)) {
        const edu = portfolioData.education[0];
        return `I'm pursuing ${edu.degree} at ${edu.institution} (${edu.period}).`;
    }
    
    // Skills
    if (q.match(/\b(skill|skills|technology|technologies|tech stack|know)\b/i)) {
        const skillCategories = Object.keys(portfolioData.skills);
        return `My skills include: <strong>Data Science & AI</strong> (Computer Vision, NLP, Generative AI), <strong>Programming</strong> (Python, SQL, C++, Java), <strong>Cloud</strong> (AWS, GCP, Azure). Currently learning: ${portfolioData.currentlyLearning.join(', ')}.`;
    }
    
    if (q.match(/\b(python)\b/i)) {
        return `Yes! Python is my primary language. I use it for ML/AI with libraries like TensorFlow, PyTorch, Scikit-learn, Pandas, and more.`;
    }
    
    if (q.match(/\b(machine learning|ml|ai|artificial intelligence|deep learning)\b/i)) {
        return `I specialize in Machine Learning and AI! My focus areas are Computer Vision, NLP, Generative AI, and deploying production-ready ML systems. Check out my projects section for examples!`;
    }
    
    if (q.match(/\b(nlp|natural language|text|language)\b/i)) {
        return `I work extensively with NLP! Projects include: Fake News Detection, Quora Question Detection, Summarization Platform, and Multi-Agent Chatbot using LLMs.`;
    }
    
    if (q.match(/\b(computer vision|cv|image|object detection)\b/i)) {
        return `I have strong Computer Vision skills! My Oral Ulcer AI App uses deep learning for medical image classification. I work with TensorFlow, OpenCV, and CNNs.`;
    }
    
    if (q.match(/\b(learning|currently learning|studying now)\b/i)) {
        return `I'm currently exploring: ${portfolioData.currentlyLearning.join(', ')}. Always staying updated with the latest in AI!`;
    }
    
    // Projects - General
    if (q.match(/\b(project|projects|work|portfolio|built|build|made)\b/i)) {
        const featuredProjects = portfolioData.projects.filter(p => p.featured).slice(0, 3);
        let response = `I've built ${portfolioData.stats.projects} projects! Here are my top ones:<br><br>`;
        featuredProjects.forEach(p => {
            response += `<strong>${p.name}</strong> - ${p.description}`;
            if (p.live) response += ` <a href="${p.live}" target="_blank" style="color: var(--first-color);">[Live Demo]</a>`;
            response += `<br><br>`;
        });
        response += `Scroll down to see all projects!`;
        return response;
    }
    
    // Specific Projects
    if (q.match(/\b(oral|ulcer|medical|health|healthcare)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Oral Ulcer"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.live}" target="_blank" style="color: var(--first-color);">Try Live Demo</a> | <a href="${project.github}" target="_blank" style="color: var(--first-color);">View Code</a>`;
    }
    
    if (q.match(/\b(chatbot|agent|multi-agent|llm|langchain)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Multi-Agent"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
    }
    
    if (q.match(/\b(house|price|prediction|real estate|property)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("House Price"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.live}" target="_blank" style="color: var(--first-color);">Try Live Demo</a>`;
    }
    
    if (q.match(/\b(blinkit|sales|analytics|dashboard|powerbi|power bi)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Blinkit"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
    }
    
    if (q.match(/\b(meeting|transcription|summarize|summary|summarization)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Meeting") || p.name.includes("Summarization"));
        if (project) {
            return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
        }
    }
    
    if (q.match(/\b(netflix|recommendation|recommender|movie)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Netflix"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
    }
    
    if (q.match(/\b(churn|customer churn|retention)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Churn"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
    }
    
    if (q.match(/\b(fake news|news|detection|classification)\b/i)) {
        const project = portfolioData.projects.find(p => p.name.includes("Fake News"));
        return `<strong>${project.name}:</strong> ${project.description}<br>Tech: ${project.tech.join(', ')}<br><a href="${project.github}" target="_blank" style="color: var(--first-color);">View on GitHub</a>`;
    }
    
    // About
    if (q.match(/\b(who|about|tell me|yourself|bio|introduction)\b/i)) {
        return `${portfolioData.about}<br><br>I have ${portfolioData.stats.experience} of experience and have worked at ${portfolioData.stats.companies} companies, building ${portfolioData.stats.projects} projects focused on Data Science, ML, and AI.`;
    }
    
    // Hiring & Availability
    if (q.match(/\b(hire|hiring|available|opportunity|job|position|open)\b/i)) {
        return `I'm currently a Data Science Intern at NUNC Systems and open to exciting opportunities! Feel free to reach out via the contact form or email me at ${portfolioData.personal.email}.`;
    }
    
    if (q.match(/\b(collaborate|collaboration|work together|partner)\b/i)) {
        return `I'd love to collaborate! Reach out through the contact form below or connect with me on <a href="${portfolioData.personal.linkedin}" target="_blank" style="color: var(--first-color);">LinkedIn</a>.`;
    }
    
    // Generic Greetings
    if (q.match(/\b(hi|hello|hey|greetings)\b/i)) {
        return `Hello! 👋 I'm Sanhith, a Data Science & AI Engineer. Ask me about my projects, skills, experience, or how to get in touch!`;
    }
    
    if (q.match(/\b(thanks|thank you|thx)\b/i)) {
        return `You're welcome! Feel free to ask anything else or use the contact form to get in touch. 😊`;
    }
    
    // Default - Help
    return `I can answer questions about:<br>
    • My <strong>projects</strong> (Oral Ulcer AI, Multi-Agent Chatbot, etc.)<br>
    • My <strong>skills</strong> (Python, ML, AI, NLP, Computer Vision)<br>
    • My <strong>experience</strong> (current role, previous work)<br>
    • <strong>Contact</strong> information (email, LinkedIn, GitHub)<br>
    • My <strong>education</strong> and what I'm currently <strong>learning</strong><br><br>
    Try asking: "Tell me about your projects" or "What are your skills?"`;
}

function askFAQ() {
    const input = document.getElementById('user-input');
    const chatBox = document.getElementById('chat-box');
    const question = input.value.trim();
    if (!question) return;

    // Append user message
    const userMsg = document.createElement('div');
    userMsg.style.cssText = 'text-align:right;margin:8px 0;padding:8px 12px;background:var(--first-color);color:white;border-radius:12px 12px 0 12px;max-width:80%;margin-left:auto;word-wrap:break-word;';
    userMsg.innerHTML = question;
    chatBox.appendChild(userMsg);

    // Show typing indicator
    const typingMsg = document.createElement('div');
    typingMsg.id = 'typing-indicator';
    typingMsg.style.cssText = 'text-align:left;margin:8px 0;padding:8px 12px;background:var(--input-color);color:var(--text-color);border-radius:12px 12px 12px 0;max-width:80%;';
    typingMsg.innerHTML = '<em>Typing...</em>';
    chatBox.appendChild(typingMsg);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Simulate thinking delay
    setTimeout(() => {
        // Remove typing indicator
        const typing = document.getElementById('typing-indicator');
        if (typing) typing.remove();
        
        // Get intelligent response
        const answer = findAnswer(question);
        
        // Append bot message
        const botMsg = document.createElement('div');
        botMsg.style.cssText = 'text-align:left;margin:8px 0;padding:8px 12px;background:var(--input-color);color:var(--text-color);border-radius:12px 12px 12px 0;max-width:80%;line-height:1.6;word-wrap:break-word;';
        botMsg.innerHTML = answer;
        chatBox.appendChild(botMsg);

        input.value = '';
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 800);
}

// Allow sending with Enter key
document.getElementById('user-input') && document.getElementById('user-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') askFAQ();
});



/*==================== CONTACT FORM SUBMISSION ====================*/
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        
        // Show loading state
        submitButton.innerHTML = 'Sending... <i class="uil uil-spinner-alt button__icon" style="animation: spin 1s linear infinite;"></i>';
        submitButton.disabled = true;
        
        try {
            const formData = new FormData(contactForm);
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                formStatus.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
                formStatus.className = 'form-status success';
                contactForm.reset();
            } else {
                throw new Error('Failed to send');
            }
        } catch (error) {
            formStatus.textContent = '✗ Oops! There was a problem. Please email me directly at sanhithreddy5131@gmail.com';
            formStatus.className = 'form-status error';
        } finally {
            // Restore button
            submitButton.innerHTML = originalButtonText;
            submitButton.disabled = false;
            
            // Hide status after 8 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
                formStatus.className = 'form-status';
            }, 8000);
        }
    });
}
