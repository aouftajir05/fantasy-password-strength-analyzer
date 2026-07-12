document.addEventListener("DOMContentLoaded", () => {

    // ==========================
    // ELEMENTS
    // ==========================

    const passwordInput = document.getElementById("password");
    const togglePassword = document.getElementById("toggle-password");
    const analyzeBtn = document.getElementById("analyze-btn");
    const btnStatus = document.getElementById("btn-status");

    const shieldContainer = document.getElementById("shield-container");
    const shieldImage = document.getElementById("shield-image");
    const aura = document.getElementById("aura");
    const shockwave = document.getElementById("shockwave");
    const particlesBox = document.getElementById("particles");

    const strengthLevel = document.getElementById("strength-level");
    const message = document.getElementById("message");

    const meterSegs = document.querySelectorAll("#meter .seg");
    const chips = document.querySelectorAll(".chip");

    const root = document.documentElement;

    // ==========================
    // TIERS — shield art, colors, particle behaviour
    // ==========================

    const TIERS = {

        veryWeak: {
            img: "../assets/shields/wooden.png",
            level: "Very Weak",
            message: "Your fortress can be broken easily.",
            color: "#b08a5b",
            glow: "#8a6740",
            particleColor: "#8a7048",
            particleCount: 4,
            particleSize: [2, 4],
            segs: 1,
            shake: true
        },

        weak: {
            img: "../assets/shields/iron.png",
            level: "Weak",
            message: "Add uppercase letters, numbers and symbols.",
            color: "#a9b7c4",
            glow: "#6f8194",
            particleColor: "#9fb4c7",
            particleCount: 7,
            particleSize: [3, 5],
            segs: 2
        },

        medium: {
            img: "../assets/shields/gold.png",
            level: "Medium",
            message: "Good password. Still improvable.",
            color: "#ffd166",
            glow: "#e0a52c",
            particleColor: "#ffcf5c",
            particleCount: 10,
            particleSize: [3, 6],
            segs: 3
        },

        strong: {
            img: "../assets/shields/diamond.png",
            level: "Strong",
            message: "Excellent protection.",
            color: "#7fdfff",
            glow: "#2ab3e8",
            particleColor: "#8be8ff",
            particleCount: 14,
            particleSize: [3, 6],
            segs: 4
        },

        legendary: {
            img: "../assets/shields/legendary.png",
            level: "Legendary Fortress",
            message: "Maximum security achieved.",
            color: "#e0aaff",
            glow: "#b829ea",
            particleColor: "#ffd76a",
            particleCount: 24,
            particleSize: [3, 7],
            segs: 5,
            burst: true
        }

    };

    // ==========================
    // SHOW / HIDE PASSWORD — the frame's own shield badge IS the button
    // ==========================

    togglePassword.addEventListener("click", () => {

        const revealed = passwordInput.type === "text";

        passwordInput.type = revealed ? "password" : "text";

        togglePassword.classList.toggle("revealed", !revealed);
        togglePassword.setAttribute("aria-pressed", String(!revealed));
        togglePassword.setAttribute("aria-label", revealed ? "Show password" : "Hide password");

        togglePassword.classList.remove("pulse");
        void togglePassword.offsetWidth;
        togglePassword.classList.add("pulse");

    });

    // ==========================
    // AMBIENT BACKGROUND EMBERS
    // ==========================

    function spawnAmbientEmbers() {

        const layer = document.getElementById("ambient-embers");
        const count = window.innerWidth < 700 ? 10 : 20;

        for (let i = 0; i < count; i++) {

            const ember = document.createElement("span");

            const size = (Math.random() * 3 + 2).toFixed(1);
            const left = (Math.random() * 100).toFixed(1);
            const duration = (Math.random() * 6 + 7).toFixed(1);
            const delay = (Math.random() * 10).toFixed(1);
            const drift = (Math.random() * 60 - 30).toFixed(0);

            ember.style.setProperty("--s", `${size}px`);
            ember.style.setProperty("--dur", `${duration}s`);
            ember.style.setProperty("--delay", `${delay}s`);
            ember.style.setProperty("--drift", `${drift}px`);
            ember.style.left = `${left}%`;

            layer.appendChild(ember);

        }

    }

    spawnAmbientEmbers();

    // ==========================
    // SHIELD PARALLAX TILT
    // ==========================

    const rightPanel = document.querySelector(".right-panel");

    rightPanel.addEventListener("mousemove", (e) => {

        const rect = rightPanel.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        shieldContainer.style.transform =
            `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;

    });

    rightPanel.addEventListener("mouseleave", () => {

        shieldContainer.style.transform = "rotateY(0deg) rotateX(0deg)";

    });

    // ==========================
    // TIER VISUALS — aura, particles, shield art
    // ==========================

    function clearParticles() {

        particlesBox.innerHTML = "";

    }

    function spawnParticles(tier) {

        clearParticles();

        for (let i = 0; i < tier.particleCount; i++) {

            const p = document.createElement("span");
            p.className = "p";

            const size = (Math.random() * (tier.particleSize[1] - tier.particleSize[0]) + tier.particleSize[0]).toFixed(1);
            const x = (Math.random() * 90 + 5).toFixed(1);
            const y = (Math.random() * 20).toFixed(1);
            const duration = (Math.random() * 1.6 + 1.8).toFixed(2);
            const delay = (Math.random() * 2).toFixed(2);
            const drift = (Math.random() * 40 - 20).toFixed(0);

            p.style.setProperty("--s", `${size}px`);
            p.style.setProperty("--x", `${x}%`);
            p.style.setProperty("--y", `${y}%`);
            p.style.setProperty("--dur", `${duration}s`);
            p.style.setProperty("--delay", `${delay}s`);
            p.style.setProperty("--drift", `${drift}px`);
            p.style.setProperty("--c", tier.particleColor);

            particlesBox.appendChild(p);

        }

    }

    function playShockwave() {

        shockwave.classList.remove("play");

        void shockwave.offsetWidth;

        shockwave.classList.add("play");

    }

    function playShake() {

        shieldContainer.classList.remove("shake");

        void shieldContainer.offsetWidth;

        shieldContainer.classList.add("shake");

        setTimeout(() => shieldContainer.classList.remove("shake"), 500);

    }

    function updateMeter(tier) {

        meterSegs.forEach((seg, i) => {

            seg.classList.toggle("lit", i < tier.segs);

        });

    }

    function applyTier(tier, trigger = false) {

        shieldImage.src = tier.img;

        root.style.setProperty("--tier-color", tier.color);
        root.style.setProperty("--tier-glow", tier.glow);
        root.style.setProperty("--tier-glow-soft", hexToRgba(tier.glow, .55));

        aura.style.background = `radial-gradient(circle, ${tier.glow} 0%, transparent 68%)`;

        spawnParticles(tier);
        updateMeter(tier);

        // shake / shockwave are payoff moments for a real analysis result,
        // not something that should fire on every keystroke reset
        if (trigger && tier.shake) playShake();
        if (trigger && tier.burst) playShockwave();

    }

    function hexToRgba(hex, alpha) {

        const clean = hex.replace("#", "");
        const bigint = parseInt(clean, 16);
        const r = (bigint >> 16) & 255;
        const g = (bigint >> 8) & 255;
        const b = bigint & 255;

        return `rgba(${r},${g},${b},${alpha})`;

    }

    // ==========================
    // LIVE CRITERIA CHIPS
    // ==========================

    function updateChips(password) {

        const rules = {
            len: password.length >= 8,
            upper: /[A-Z]/.test(password),
            lower: /[a-z]/.test(password),
            number: /[0-9]/.test(password),
            symbol: /[^A-Za-z0-9]/.test(password)
        };

        chips.forEach((chip) => {

            const rule = chip.dataset.rule;

            chip.classList.toggle("active", !!rules[rule]);

        });

    }

    // ==========================
    // RESET UI
    // ==========================

    function resetUI() {

        applyTier(TIERS.veryWeak);

        updateChips(passwordInput.value);

        strengthLevel.textContent = "Waiting...";

        message.textContent =
            "Press Analyze Fortress to begin.";

    }

    resetUI();

    passwordInput.addEventListener("input", () => {

        updateChips(passwordInput.value);

        // keep the shield/meter/aura in the idle "wooden" state until
        // the guardian actually renders a verdict via the Analyze button
        applyTier(TIERS.veryWeak);

        strengthLevel.textContent = "Waiting...";

        message.textContent =
            "Press Analyze Fortress to begin.";

    });

    // ==========================
    // PASSWORD SCORING
    // ==========================

    function analyzePassword(password) {

        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;

        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        if (score <= 2) return TIERS.veryWeak;
        if (score === 3) return TIERS.weak;
        if (score === 4) return TIERS.medium;
        if (score === 5) return TIERS.strong;

        return TIERS.legendary;

    }

    // ==========================
    // ANALYZE BUTTON
    // ==========================

    analyzeBtn.addEventListener("click", () => {

        const password = passwordInput.value.trim();

        if (password === "") {

            strengthLevel.textContent = "No Password";

            message.textContent =
                "Please enter a password first.";

            applyTier(TIERS.veryWeak);

            return;

        }

        analyzeBtn.disabled = true;
        btnStatus.textContent = "Analyzing Fortress...";

        setTimeout(() => {

            const tier = analyzePassword(password);

            applyTier(tier, true);

            strengthLevel.textContent = tier.level;
            message.textContent = tier.message;

            analyzeBtn.disabled = false;

        }, 1200);

    });

});
