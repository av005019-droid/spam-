/* ==========================================================================
   HAPPY GIRLFRIEND'S DAY - COMPILED JAVASCRIPT BROWSER SCRIPT (TYPEWRITER ANIMATED)
   Layered Technology: JavaScript (Compiled from TypeScript)
   ========================================================================== */

class RomanticApp {
  constructor() {
    this.config = null;
    this.gl = null;
    this.program = null;
    this.startTime = Date.now();
    this.currentStep = 0;
    this.isTyping = false;
    document.addEventListener('DOMContentLoaded', () => this.init());
  }

  async init() {
    await this.loadConfig();
    this.initWebGLShader();
    this.initBlossoms();
    this.initLockScreen();
    this.initSlideNavigation();
    this.renderContent();
  }


  async loadConfig() {
    try {
      const response = await fetch('content.json');
      this.config = await response.json();
    } catch (err) {
      console.warn('Using default configuration fallback:', err);
      this.config = {
        password: "love",
        errorMessage: "Oops! Try again with love! 💖",
        heroTitle: "Happy Girlfriend's Day",
        heroSubtitle: "Today and every day, celebrating you.",
        polaroidCaption: "My Favorite Person 💖",
        posterPath: "images/poster.jpg",
        loveLetter: [
          "My love,",
          "Some people search a lifetime for a feeling I found the moment I met you.\nYou didn't just walk into my life — you rearranged it, gently, for the better.",
          "Every ordinary day feels worth remembering when you're in it.\nYour laugh finds the quiet corners of my mind and filling them with light.\nThe way you care for people, even on hard days, still amazes me.\nYou carry so much strength, and still make room for softness.",
          "I love how you light up over the smallest things.\nI love how honest you are, even when it's hard.\nI love that you challenge me to be better, without asking me to be someone else.",
          "Thank you for choosing me, again and again.\nThank you for your patience, your warmth, your loyalty.\nThank you for being my peace in the middle of chaos.",
          "You are my favorite person to tell things to,\nmy favorite voice at the end of a long day,\nmy favorite hand to hold when the world feels too big.",
          "I'm not perfect, but every version of me wants to keep choosing you.",
          "You are loved. Deeply. Completely. Without conditions.",
          "Happy Girlfriend's Day, my love.\nHere's to every memory we've made, and every one still ahead.",
          "Your love"
        ]
      };
    }
  }

  initWebGLShader() {
    const canvas = document.getElementById('shader-canvas');
    if (!canvas) return;

    this.gl = canvas.getContext('webgl');
    if (!this.gl) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      this.gl.viewport(0, 0, canvas.width, canvas.height);
    };
    window.addEventListener('resize', resize);
    resize();

    const vsSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      void main() {
        vec2 st = gl_FragCoord.xy / u_resolution.xy;
        vec3 color1 = vec3(0.07, 0.02, 0.12);
        vec3 color2 = vec3(0.28, 0.08, 0.35);
        float pulse = sin(u_time * 0.5) * 0.5 + 0.5;
        vec3 color = mix(color1, color2, st.y * 0.8 + pulse * 0.2);
        gl_FragColor = vec4(color, 1.0);
      }
    `;

    const vertShader = this.createShader(this.gl.VERTEX_SHADER, vsSource);
    const fragShader = this.createShader(this.gl.FRAGMENT_SHADER, fsSource);

    if (!vertShader || !fragShader) return;

    this.program = this.gl.createProgram();
    if (!this.program) return;

    this.gl.attachShader(this.program, vertShader);
    this.gl.attachShader(this.program, fragShader);
    this.gl.linkProgram(this.program);
    this.gl.useProgram(this.program);

    const positionBuffer = this.gl.createBuffer();
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, positionBuffer);
    this.gl.bufferData(
      this.gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      this.gl.STATIC_DRAW
    );

    const positionLocation = this.gl.getAttribLocation(this.program, 'a_position');
    this.gl.enableVertexAttribArray(positionLocation);
    this.gl.vertexAttribPointer(positionLocation, 2, this.gl.FLOAT, false, 0, 0);

    const render = () => {
      if (!this.gl || !this.program) return;
      const uRes = this.gl.getUniformLocation(this.program, 'u_resolution');
      const uTime = this.gl.getUniformLocation(this.program, 'u_time');

      this.gl.uniform2f(uRes, canvas.width, canvas.height);
      this.gl.uniform1f(uTime, (Date.now() - this.startTime) * 0.001);

      this.gl.drawArrays(this.gl.TRIANGLES, 0, 6);
      requestAnimationFrame(render);
    };

    render();
  }

  createShader(type, source) {
    if (!this.gl) return null;
    const shader = this.gl.createShader(type);
    if (!shader) return null;

    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    return shader;
  }

  initBlossoms() {
    const container = document.getElementById('blossom-container');
    if (!container) return;

    const blossoms = ['🌸', '🌺', '🌹', '✨', '💖', '💮', '🌷'];
    const totalPetals = 35;
    const totalStars = 25;

    // Create floating blossoms & petals
    for (let i = 0; i < totalPetals; i++) {
      const petal = document.createElement('div');
      petal.className = 'floating-petal';
      petal.textContent = blossoms[Math.floor(Math.random() * blossoms.length)];
      
      const leftPos = Math.random() * 100;
      const duration = 6 + Math.random() * 10;
      const delay = Math.random() * 8;
      const fontSize = 14 + Math.random() * 22;

      petal.style.left = `${leftPos}vw`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.fontSize = `${fontSize}px`;

      container.appendChild(petal);
    }

    // Create glowing background stars
    for (let i = 0; i < totalStars; i++) {
      const star = document.createElement('div');
      star.className = 'glowing-star';
      
      const leftPos = Math.random() * 100;
      const topPos = Math.random() * 100;
      const size = 3 + Math.random() * 5;
      const duration = 1.5 + Math.random() * 3;
      const delay = Math.random() * 3;

      star.style.left = `${leftPos}vw`;
      star.style.top = `${topPos}vh`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.animationDuration = `${duration}s`;
      star.style.animationDelay = `${delay}s`;

      container.appendChild(star);
    }
  }

  initLockScreen() {

    const passwordInput = document.getElementById('password-input');
    const unlockBtn = document.getElementById('unlock-btn');
    const errorText = document.getElementById('error-text');
    const lockCard = document.getElementById('lock-card');
    const lockOverlay = document.getElementById('lock-overlay');
    const mainWrapper = document.getElementById('main-wrapper');

    const handleUnlock = () => {
      if (!this.config) return;

      const userVal = passwordInput.value.trim().toLowerCase();
      if (userVal === this.config.password.toLowerCase()) {
        errorText.textContent = "";
        lockOverlay.classList.add('unlocked');
        mainWrapper.classList.remove('hidden');
        this.goToStep(0);
      } else {
        errorText.textContent = this.config.errorMessage;
        lockCard.classList.remove('shake');
        void lockCard.offsetWidth;
        lockCard.classList.add('shake');
      }
    };

    unlockBtn?.addEventListener('click', handleUnlock);
    passwordInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleUnlock();
    });
  }

  initSlideNavigation() {
    const navButtons = document.querySelectorAll('.btn-nav');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetStep = parseInt(btn.getAttribute('data-goto') || '0', 10);
        this.goToStep(targetStep);
      });
    });

    const stepDots = document.querySelectorAll('.step-dot');
    stepDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const targetStep = parseInt(dot.getAttribute('data-step') || '0', 10);
        this.goToStep(targetStep);
      });
    });
  }

  goToStep(stepIndex) {
    this.currentStep = stepIndex;

    const slides = document.querySelectorAll('.slide-card');
    slides.forEach((slide, idx) => {
      if (idx === stepIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    const dots = document.querySelectorAll('.step-dot');
    dots.forEach((dot, idx) => {
      if (idx === stepIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    if (stepIndex === 3) {
      this.startTypewriterLetter();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderContent() {
    if (!this.config) return;

    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const polaroidCaption = document.getElementById('polaroid-caption');
    const polaroidImg = document.getElementById('polaroid-img');

    if (heroTitle) heroTitle.textContent = this.config.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = this.config.heroSubtitle;
    if (polaroidCaption) polaroidCaption.textContent = this.config.polaroidCaption;
    if (polaroidImg) polaroidImg.src = this.config.posterPath;
  }

  async startTypewriterLetter() {
    const letterBody = document.getElementById('letter-body');
    if (!letterBody || !this.config?.loveLetter) return;

    letterBody.innerHTML = '';
    this.isTyping = true;

    for (let i = 0; i < this.config.loveLetter.length; i++) {
      if (!this.isTyping) break;

      const paragraphText = this.config.loveLetter[i];
      const p = document.createElement('p');
      p.className = 'typewriter-para';
      letterBody.appendChild(p);

      for (let charIndex = 0; charIndex < paragraphText.length; charIndex++) {
        if (!this.isTyping) break;
        p.textContent += paragraphText[charIndex];
        await new Promise(res => setTimeout(res, 20));
      }

      await new Promise(res => setTimeout(res, 300));
    }
  }
}

new RomanticApp();
