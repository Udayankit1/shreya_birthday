/**
 * ===================================================
 * ROMANTIC BIRTHDAY SURPRISE SCRIPT
 * For Shreya Jha ❤️ from Ankit Jha
 * Pure Vanilla JavaScript — No external dependencies
 * ===================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const openingScreen = document.getElementById('opening-screen');
  const mainExperience = document.getElementById('main-experience');
  const mainSurpriseBtn = document.getElementById('main-surprise-btn');
  const giftIcon = document.getElementById('gift-icon');
  const musicController = document.getElementById('music-controller');
  const musicToggleBtn = document.getElementById('music-toggle-btn');
  const musicBars = document.getElementById('music-bars');
  const bgMusic = document.getElementById('bg-music');
  
  // Cake Elements
  const interactiveCake = document.getElementById('interactive-cake');
  const cakeStage = document.getElementById('cake-stage');
  const flames = document.querySelectorAll('.flame');
  const smokes = document.querySelectorAll('.smoke');
  const wishMsg1 = document.getElementById('wish-msg-1');
  const wishMsg2 = document.getElementById('wish-msg-2');
  const cakeInstruction = document.getElementById('cake-instruction');
  let candlesBlown = false;

  // Perks Cards
  const perkCards = document.querySelectorAll('.perk-card');
  const claimedCountEl = document.getElementById('claimed-count');
  let claimedCount = 0;

  // Quiz Elements
  const quizBtns = document.querySelectorAll('.quiz-btn');
  const feedbackCard = document.getElementById('feedback-card');
  const feedbackText = document.getElementById('feedback-text');
  const feedbackIcon = document.getElementById('feedback-icon');

  // Envelope & Letter Elements
  const envelope = document.getElementById('envelope');
  const waxSeal = document.getElementById('wax-seal');
  const letterPaper = document.getElementById('letter-paper');
  const envelopePrompt = document.getElementById('envelope-prompt');
  let isEnvelopeOpen = false;

  // Final Celebration Elements
  const finalSurpriseBtn = document.getElementById('final-surprise-btn');
  const finalModal = document.getElementById('final-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalReplayBtn = document.getElementById('modal-replay-btn');

  // Canvases
  const ambientCanvas = document.getElementById('ambient-canvas');
  const confettiCanvas = document.getElementById('confetti-canvas');
  const ambientCtx = ambientCanvas ? ambientCanvas.getContext('2d') : null;
  const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;

  // Audio Synth Engine (Fallback if MP3 is missing)
  let audioCtx = null;
  let isSynthPlaying = false;
  let isMusicPlaying = false;
  let synthInterval = null;

  /* ===================================================
     1. CANVAS RESIZE & AMBIENT FLOATING PARTICLES
     =================================================== */
  let width = window.innerWidth;
  let height = window.innerHeight;

  function resizeCanvases() {
    width = window.innerWidth;
    height = window.innerHeight;
    if (ambientCanvas) {
      ambientCanvas.width = width;
      ambientCanvas.height = height;
    }
    if (confettiCanvas) {
      confettiCanvas.width = width;
      confettiCanvas.height = height;
    }
  }
  window.addEventListener('resize', resizeCanvases);
  resizeCanvases();

  // Floating Hearts & Stars
  const ambientParticles = [];
  const particleSymbols = ['❤️', '✨', '🌸', '💕', '⭐', '💖'];

  class AmbientParticle {
    constructor() {
      this.reset(true);
    }
    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 20;
      this.size = Math.random() * 14 + 10;
      this.symbol = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];
      this.speedY = Math.random() * 0.8 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.02;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.rotation += this.rotSpeed;
      if (this.y < -30) this.reset();
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.font = `${this.size}px serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(this.symbol, 0, 0);
      ctx.restore();
    }
  }

  for (let i = 0; i < 30; i++) {
    ambientParticles.push(new AmbientParticle());
  }

  function animateAmbient() {
    if (ambientCtx) {
      ambientCtx.clearRect(0, 0, width, height);
      ambientParticles.forEach(p => {
        p.update();
        p.draw(ambientCtx);
      });
    }
    requestAnimationFrame(animateAmbient);
  }
  animateAmbient();

  /* ===================================================
     2. CONFETTI & FIREWORKS ENGINE
     =================================================== */
  const confettiParticles = [];
  const fireworks = [];

  class ConfettiPiece {
    constructor(x, y, burst = true) {
      this.x = x || Math.random() * width;
      this.y = y || (burst ? height * 0.5 : -10);
      this.size = Math.random() * 8 + 6;
      const colors = ['#f43f5e', '#ec4899', '#a855f7', '#fbbf24', '#38bdf8', '#34d399', '#ffffff'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
      
      if (burst) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 12 + 4;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 4;
      } else {
        this.vx = (Math.random() - 0.5) * 4;
        this.vy = Math.random() * 4 + 2;
      }
      
      this.gravity = 0.18;
      this.drag = 0.96;
      this.rotation = Math.random() * Math.PI * 2;
      this.rotationSpeed = (Math.random() - 0.5) * 0.2;
      this.opacity = 1;
      this.fade = Math.random() * 0.01 + 0.005;
    }
    update() {
      this.vx *= this.drag;
      this.vy *= this.drag;
      this.vy += this.gravity;
      this.x += this.vx;
      this.y += this.vy;
      this.rotation += this.rotationSpeed;
      this.opacity -= this.fade;
    }
    draw(ctx) {
      ctx.save();
      ctx.globalAlpha = Math.max(this.opacity, 0);
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rotation);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size * 0.6);
      ctx.restore();
    }
  }

  class Firework {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      this.sparks = [];
      const colors = ['#ff007f', '#ff77aa', '#ffea00', '#00e5ff', '#b388ff', '#ffffff'];
      const sparkCount = 45;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 / sparkCount) * i + (Math.random() * 0.2);
        const speed = Math.random() * 6 + 2;
        this.sparks.push({
          x: this.x,
          y: this.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: colors[Math.floor(Math.random() * colors.length)],
          alpha: 1,
          size: Math.random() * 3 + 2
        });
      }
    }
    update() {
      this.sparks.forEach(s => {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;
        s.vx *= 0.98;
        s.vy *= 0.98;
        s.alpha -= 0.015;
      });
      this.sparks = this.sparks.filter(s => s.alpha > 0);
    }
    draw(ctx) {
      this.sparks.forEach(s => {
        ctx.save();
        ctx.globalAlpha = Math.max(s.alpha, 0);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
  }

  function launchConfettiBurst(originX, originY, count = 70) {
    const x = originX || width / 2;
    const y = originY || height / 2;
    for (let i = 0; i < count; i++) {
      confettiParticles.push(new ConfettiPiece(x, y, true));
    }
  }

  function launchFirework(x, y) {
    fireworks.push(new Firework(x, y));
  }

  function animateConfetti() {
    if (confettiCtx) {
      confettiCtx.clearRect(0, 0, width, height);

      for (let i = confettiParticles.length - 1; i >= 0; i--) {
        const p = confettiParticles[i];
        p.update();
        p.draw(confettiCtx);
        if (p.opacity <= 0 || p.y > height + 20) {
          confettiParticles.splice(i, 1);
        }
      }

      for (let i = fireworks.length - 1; i >= 0; i--) {
        const fw = fireworks[i];
        fw.update();
        fw.draw(confettiCtx);
        if (fw.sparks.length === 0) {
          fireworks.splice(i, 1);
        }
      }
    }
    requestAnimationFrame(animateConfetti);
  }
  animateConfetti();

  /* ===================================================
     3. MUSIC ENGINE & SYNTHESIZER FALLBACK
     =================================================== */
  const birthdayMelodyNotes = [
    { note: 261.63, dur: 0.3 }, // C4
    { note: 261.63, dur: 0.3 }, // C4
    { note: 293.66, dur: 0.6 }, // D4
    { note: 261.63, dur: 0.6 }, // C4
    { note: 349.23, dur: 0.6 }, // F4
    { note: 329.63, dur: 1.0 }, // E4
    
    { note: 261.63, dur: 0.3 }, // C4
    { note: 261.63, dur: 0.3 }, // C4
    { note: 293.66, dur: 0.6 }, // D4
    { note: 261.63, dur: 0.6 }, // C4
    { note: 392.00, dur: 0.6 }, // G4
    { note: 349.23, dur: 1.0 }, // F4
    
    { note: 261.63, dur: 0.3 }, // C4
    { note: 261.63, dur: 0.3 }, // C4
    { note: 523.25, dur: 0.6 }, // C5
    { note: 440.00, dur: 0.6 }, // A4
    { note: 349.23, dur: 0.6 }, // F4
    { note: 329.63, dur: 0.6 }, // E4
    { note: 293.66, dur: 0.8 }, // D4
    
    { note: 466.16, dur: 0.3 }, // Bb4
    { note: 466.16, dur: 0.3 }, // Bb4
    { note: 440.00, dur: 0.6 }, // A4
    { note: 349.23, dur: 0.6 }, // F4
    { note: 392.00, dur: 0.6 }, // G4
    { note: 349.23, dur: 1.2 }, // F4
  ];

  let currentNoteIdx = 0;

  function playSynthMelodyNote() {
    if (!audioCtx || !isSynthPlaying) return;
    try {
      const item = birthdayMelodyNotes[currentNoteIdx];
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      // Soft chime tone (triangle + sine harmonic blend)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(item.note, audioCtx.currentTime);
      
      gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.18, audioCtx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + item.dur * 0.95);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start(audioCtx.currentTime);
      osc.stop(audioCtx.currentTime + item.dur);
      
      currentNoteIdx = (currentNoteIdx + 1) % birthdayMelodyNotes.length;
      synthInterval = setTimeout(playSynthMelodyNote, item.dur * 850);
    } catch (e) {
      console.log('Synth notice:', e);
    }
  }

  function startAudioPlayback() {
    isMusicPlaying = true;
    if (musicBars) musicBars.classList.add('playing');
    
    // Attempt MP3 play
    if (bgMusic) {
      const playPromise = bgMusic.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If MP3 fails, start the Web Audio melody synthesizer
          startSynthFallback();
        });
      }
    } else {
      startSynthFallback();
    }
  }

  function startSynthFallback() {
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          audioCtx = new AudioContextClass();
        }
      }
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      isSynthPlaying = true;
      clearTimeout(synthInterval);
      playSynthMelodyNote();
    } catch (e) {
      console.log('Audio Context notice:', e);
    }
  }

  function pauseAudioPlayback() {
    isMusicPlaying = false;
    if (musicBars) musicBars.classList.remove('playing');
    if (bgMusic) bgMusic.pause();
    isSynthPlaying = false;
    clearTimeout(synthInterval);
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener('click', () => {
      if (isMusicPlaying) {
        pauseAudioPlayback();
      } else {
        startAudioPlayback();
      }
    });
  }

  /* ===================================================
     4. SIGNATURE SURPRISE BUTTON INTERACTION
     =================================================== */
  let isSurpriseClicked = false;

  if (mainSurpriseBtn) {
    mainSurpriseBtn.addEventListener('click', (e) => {
      if (isSurpriseClicked) return;
      isSurpriseClicked = true;

      // 1. Button active animation & ripple
      mainSurpriseBtn.style.transform = 'scale(0.95)';
      if (giftIcon) {
        giftIcon.style.transform = 'scale(1.5) rotate(20deg)';
      }

      // 2. Confetti and heart bursts from button position
      const rect = mainSurpriseBtn.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;
      
      launchConfettiBurst(btnCenterX, btnCenterY, 80);

      // 3. Audio kickoff
      startAudioPlayback();

      // 4. Smooth Transition after 1.2 seconds
      setTimeout(() => {
        if (openingScreen) {
          openingScreen.classList.add('fade-out');
        }
        
        setTimeout(() => {
          if (openingScreen) openingScreen.style.display = 'none';
          if (mainExperience) {
            mainExperience.classList.remove('hidden-content');
            mainExperience.style.display = 'flex';
            setTimeout(() => {
              mainExperience.style.opacity = '1';
              initScrollReveal();
            }, 50);
          }
          if (musicController) {
            musicController.classList.remove('hidden');
          }
          // Welcome confetti shower
          launchConfettiBurst(width * 0.3, height * 0.2, 50);
          launchConfettiBurst(width * 0.7, height * 0.2, 50);
        }, 800);
      }, 1000);
    });
  }

  /* ===================================================
     5. INTERACTIVE CAKE & CANDLES
     =================================================== */
  function blowOutCandles() {
    if (candlesBlown) return;
    candlesBlown = true;

    // Blow flames
    flames.forEach(flame => flame.classList.add('blown-out'));
    
    // Smoke animations
    smokes.forEach(smoke => smoke.classList.add('active'));

    // Update instruction
    if (cakeInstruction) {
      cakeInstruction.innerHTML = '<span>✨ Wish made! ✨</span>';
      cakeInstruction.style.borderColor = '#10b981';
      cakeInstruction.style.color = '#34d399';
    }

    // Sparkles and confetti burst around cake
    const cakeRect = interactiveCake.getBoundingClientRect();
    launchConfettiBurst(cakeRect.left + cakeRect.width / 2, cakeRect.top + cakeRect.height / 3, 60);

    // Reveal messages in sequence
    setTimeout(() => {
      if (wishMsg1) wishMsg1.classList.add('show');
    }, 600);

    setTimeout(() => {
      if (wishMsg2) wishMsg2.classList.add('show');
      launchConfettiBurst(width / 2, height / 3, 40);
    }, 2400);
  }

  if (cakeStage) {
    cakeStage.addEventListener('click', blowOutCandles);
  }

  /* ===================================================
     6. THINGS SHREYA DESERVES (PERKS)
     =================================================== */
  perkCards.forEach(card => {
    card.addEventListener('click', () => {
      const isClaimed = card.classList.contains('claimed');
      if (!isClaimed) {
        card.classList.add('claimed');
        claimedCount++;
        
        // Mini burst
        const rect = card.getBoundingClientRect();
        launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 15);
      } else {
        card.classList.remove('claimed');
        claimedCount--;
      }
      
      if (claimedCountEl) {
        claimedCountEl.textContent = claimedCount;
      }
    });
  });

  /* ===================================================
     7. PLAYFUL QUIZ INTERACTION
     =================================================== */
  const quizResponses = {
    ankit: {
      text: "Correct answer. I knew you were smart. 😌❤️",
      icon: "☕",
      celebrate: true
    },
    someone: {
      text: "Nice try 😂 But I'm still taking you for coffee.",
      icon: "😏",
      celebrate: false
    },
    think: {
      text: "Take your time… I'll just be here waiting with the coffee. ☕😂",
      icon: "⏳",
      celebrate: false
    }
  };

  quizBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      quizBtns.forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');

      const answer = btn.getAttribute('data-answer');
      const response = quizResponses[answer];

      if (response && feedbackText && feedbackCard) {
        feedbackText.textContent = response.text;
        feedbackIcon.textContent = response.icon;
        feedbackCard.classList.remove('show');
        
        setTimeout(() => {
          feedbackCard.classList.add('show');
        }, 50);

        if (response.celebrate) {
          const rect = btn.getBoundingClientRect();
          launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 35);
        }
      }
    });
  });

  /* ===================================================
     8. INTERACTIVE LOVE LETTER & ENVELOPE
     =================================================== */
  function toggleEnvelope() {
    isEnvelopeOpen = !isEnvelopeOpen;
    if (envelope) {
      envelope.classList.toggle('open', isEnvelopeOpen);
    }
    if (letterPaper) {
      letterPaper.classList.toggle('open', isEnvelopeOpen);
    }
    if (envelopePrompt) {
      envelopePrompt.innerHTML = isEnvelopeOpen 
        ? '<span>💌 Tap letter to fold back</span>' 
        : '<span>💌 Tap the wax seal to open</span>';
    }

    if (isEnvelopeOpen) {
      const rect = envelope.getBoundingClientRect();
      launchConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 40);
    }
  }

  if (waxSeal) waxSeal.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleEnvelope();
  });
  if (envelope) envelope.addEventListener('click', toggleEnvelope);

  /* ===================================================
     9. FINAL GRAND CELEBRATION
     =================================================== */
  function triggerGrandCelebration() {
    if (finalModal) {
      finalModal.classList.remove('hidden');
    }
    
    // Launch celebratory fireworks & confetti loop
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        launchFirework(
          Math.random() * (width * 0.7) + width * 0.15,
          Math.random() * (height * 0.5) + height * 0.15
        );
        launchConfettiBurst(Math.random() * width, Math.random() * (height * 0.4), 30);
      }, i * 350);
    }
  }

  if (finalSurpriseBtn) {
    finalSurpriseBtn.addEventListener('click', triggerGrandCelebration);
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', () => {
      if (finalModal) finalModal.classList.add('hidden');
    });
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', () => {
      if (finalModal) finalModal.classList.add('hidden');
    });
  }

  if (modalReplayBtn) {
    modalReplayBtn.addEventListener('click', () => {
      triggerGrandCelebration();
    });
  }

  /* ===================================================
     10. SCROLL REVEAL OBSERVER
     =================================================== */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }
});
