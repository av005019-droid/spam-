/* ==========================================================================
   HAPPY GIRLFRIEND'S DAY - TYPESCRIPT SCRIPT (TYPEWRITER ANIMATED TEXT)
   Layered Technology: TypeScript
   ========================================================================== */

interface ContentConfig {
  password: string;
  errorMessage: string;
  heroTitle: string;
  heroSubtitle: string;
  polaroidCaption: string;
  posterPath: string;
  loveLetter: string[];
}

class RomanticApp {
  private config: ContentConfig | null = null;
  private gl: WebGLRenderingContext | null = null;
  private program: WebGLProgram | null = null;
  private startTime: number = Date.now();
  private currentStep: number = 0;
  private isTyping: boolean = false;

  constructor() {
    document.addEventListener('DOMContentLoaded', () => this.init());
  }

  private async init(): Promise<void> {
    await this.loadConfig();
    this.initWebGLShader();
    this.initBlossoms();
    this.initLockScreen();
    this.initSlideNavigation();
    this.renderContent();
  }


  private async loadConfig(): Promise<void> {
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
        loveLetter: ["My love,", "You are loved. Deeply. Completely. Without conditions.", "Your love"]
      };
    }
  }

  private initWebGLShader(): void {
    const canvas = document.getElementById('shader-canvas') as HTMLCanvasElement;
    if (!canvas) return;

    this.gl = canvas.getContext('webgl');
    if (!this.gl) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      this.gl?.viewport(0, 0, canvas.width, canvas.height);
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

  private createShader(type: number, source: string): WebGLShader | null {
    if (!this.gl) return null;
    const shader = this.gl.createShader(type);
    if (!shader) return null;

    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    return shader;
  }

  private initLockScreen(): void {
    const passwordInput = document.getElementById('password-input') as HTMLInputElement;
    const unlockBtn = document.getElementById('unlock-btn') as HTMLButtonElement;
    const errorText = document.getElementById('error-text') as HTMLParagraphElement;
    const lockCard = document.getElementById('lock-card') as HTMLDivElement;
    const lockOverlay = document.getElementById('lock-overlay') as HTMLDivElement;
    const mainWrapper = document.getElementById('main-wrapper') as HTMLElement;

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
    passwordInput?.addEventListener('keypress', (e: KeyboardEvent) => {
      if (e.key === 'Enter') handleUnlock();
    });
  }

  private initSlideNavigation(): void {
    const navButtons = document.querySelectorAll<HTMLButtonElement>('.btn-nav');
    navButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetStep = parseInt(btn.getAttribute('data-goto') || '0', 10);
        this.goToStep(targetStep);
      });
    });

    const stepDots = document.querySelectorAll<HTMLButtonElement>('.step-dot');
    stepDots.forEach(dot => {
      dot.addEventListener('click', () => {
        const targetStep = parseInt(dot.getAttribute('data-step') || '0', 10);
        this.goToStep(targetStep);
      });
    });
  }

  private goToStep(stepIndex: number): void {
    this.currentStep = stepIndex;

    const slides = document.querySelectorAll<HTMLElement>('.slide-card');
    slides.forEach((slide, idx) => {
      if (idx === stepIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    const dots = document.querySelectorAll<HTMLElement>('.step-dot');
    dots.forEach((dot, idx) => {
      if (idx === stepIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });

    // Trigger Typewriter effect if reaching Love Letter slide (Step 3)
    if (stepIndex === 3) {
      this.startTypewriterLetter();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  private renderContent(): void {
    if (!this.config) return;

    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const polaroidCaption = document.getElementById('polaroid-caption');
    const polaroidImg = document.getElementById('polaroid-img') as HTMLImageElement;

    if (heroTitle) heroTitle.textContent = this.config.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = this.config.heroSubtitle;
    if (polaroidCaption) polaroidCaption.textContent = this.config.polaroidCaption;
    if (polaroidImg) polaroidImg.src = this.config.posterPath;
  }

  private async startTypewriterLetter(): Promise<void> {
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
