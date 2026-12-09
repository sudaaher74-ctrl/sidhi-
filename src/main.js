import './styles.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { JOURNEY_CONFIG } from './data/quotes.js';
import { soundEngine } from './audio/soundEngine.js';
import { createPracticeGroundChapter } from './chapters/practiceGround.js';
import { createScootyHomeChapter } from './chapters/scootyRide.js';
import { createOldPanvelHomeChapter } from './chapters/oldPanvelHome.js';
import { createMorningBlessingChapter } from './chapters/morningBlessing.js';
import { createTrainJourneyChapter } from './chapters/trainJourney.js';
import { createAssamArenaChapter } from './chapters/assamArena.js';

// --- RENDERER, SCENE, CAMERA & SKY DOME ---
const mount = document.getElementById('canvas-mount');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(mount.clientWidth, mount.clientHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
mount.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2('#f7b983', 0.0085);

function updateResponsiveFov(w, h) {
  const aspect = w / Math.max(1, h);
  camera.aspect = aspect;
  // Widen vertical FOV gently on portrait phones so horizontal scenes & characters never crop
  camera.fov = aspect < 1 ? THREE.MathUtils.clamp(46 + (1 - aspect) * 28, 46, 62) : 46;
  camera.updateProjectionMatrix();
}

const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 300);
updateResponsiveFov(mount.clientWidth, mount.clientHeight);
camera.position.set(-4.2, 4.1, -11.4);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.065;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 2.6;
controls.maxDistance = 68;

// Stylized Pixar gradient Sky Dome
const skyUniforms = {
  uTop: { value: new THREE.Color('#ff8952') },
  uBottom: { value: new THREE.Color('#ffe0a3') },
};
const skyDome = new THREE.Mesh(
  new THREE.SphereGeometry(180, 28, 18),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: skyUniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTop;
      uniform vec3 uBottom;
      varying vec3 vWorldPos;
      void main() {
        float h = clamp(normalize(vWorldPos).y * 1.35 + 0.12, 0.0, 1.0);
        vec3 col = mix(uBottom, uTop, smoothstep(0.0, 1.0, h));
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  })
);
scene.add(skyDome);

const hemiLight = new THREE.HemisphereLight('#ffe3c2', '#4c5b48', 0.95);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight('#ffd38c', 2.25);
sunLight.position.set(8, 16, 14);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
sunLight.shadow.camera.near = 1;
sunLight.shadow.camera.far = 90;
sunLight.shadow.camera.left = -28;
sunLight.shadow.camera.right = 28;
sunLight.shadow.camera.top = 28;
sunLight.shadow.camera.bottom = -28;
sunLight.shadow.bias = -0.0005;
scene.add(sunLight);

const rimLight = new THREE.DirectionalLight('#93c5fd', 0.45);
rimLight.position.set(-14, 10, -16);
scene.add(rimLight);

// --- DOM REFERENCES ---
const introOverlay = document.getElementById('intro-overlay');
const btnStartExp = document.getElementById('btn-start-experience');
const hudTop = document.getElementById('hud-top');
const hudBottom = document.getElementById('hud-bottom');
const stepperEl = document.getElementById('chapter-stepper');
const btnMute = document.getElementById('btn-mute');
const btnFullscreen = document.getElementById('btn-fullscreen');
const btnPause = document.getElementById('btn-pause');
const scoreToast = document.getElementById('score-toast');
const joystickZone = document.getElementById('joystick-zone');
const joystickBase = document.getElementById('joystick-base');
const joystickKnob = document.getElementById('joystick-knob');
const cinemaSubtitle = document.getElementById('cinema-subtitle');
const controlsDock = document.getElementById('controls-dock');
const letterDialog = document.getElementById('letter-dialog');

// Populate Good-Luck Letter modal content
document.getElementById('letter-badge').textContent = JOURNEY_CONFIG.finaleLetter.badge;
document.getElementById('letter-title').textContent = JOURNEY_CONFIG.finaleLetter.heading;
document.getElementById('letter-closing-quote').textContent =
  JOURNEY_CONFIG.finaleLetter.closingQuote;
document.getElementById('letter-signature').textContent = JOURNEY_CONFIG.senderSignature;
const letterBodyEl = document.getElementById('letter-body');
JOURNEY_CONFIG.finaleLetter.paragraphs.forEach((pText) => {
  const p = document.createElement('p');
  p.textContent = pText;
  letterBodyEl.appendChild(p);
});

// --- MODERN-WEB-GUIDANCE DIALOG HELPERS ---
let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(element) {
  if (!element.open) return;
  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '');
    const animations = element.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((r) => window.setTimeout(r, 1000)),
      ]);
    }
    if (!element.hasAttribute('data-closing')) return;
    element.removeAttribute('data-closing');
  }
  element.close();
}

if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  letterDialog.addEventListener('pointerdown', (e) => {
    pressedOutside = isOutside(e, letterDialog);
  });
  letterDialog.addEventListener('pointerup', (e) => {
    if (pressedOutside && isOutside(e, letterDialog)) {
      closeTopLayer(letterDialog);
    }
  });
}

letterDialog.addEventListener('cancel', (event) => {
  if (!supportsTopLayerExit()) {
    event.preventDefault();
    closeTopLayer(letterDialog);
  }
});

letterDialog.addEventListener('close', () => {
  letterDialog.returnValue = '';
});

function openGoodLuckLetter() {
  soundEngine.playVictoryFanfare();
  if (!letterDialog.open) {
    letterDialog.showModal();
    letterDialog.scrollTop = 0;
  }
}

let toastTimer = null;
function showToast(msg, duration = 2200) {
  scoreToast.textContent = msg;
  scoreToast.classList.add('is-visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    scoreToast.classList.remove('is-visible');
  }, duration);
}

function setSubtitle(text) {
  cinemaSubtitle.textContent = text;
}

// --- INSTANTIATE ALL 6 AUTO-PLAYING CINEMA CHAPTERS ---
const chapters = [];
let activeIndex = 0;
let cameraLerpActive = false;
let cameraGoalPos = new THREE.Vector3();
let cameraGoalTarget = new THREE.Vector3();
let userOrbiting = false;
let chapterReady = false;

controls.addEventListener('start', () => {
  userOrbiting = true;
  cameraLerpActive = false;
});
controls.addEventListener('end', () => {
  userOrbiting = false;
});

// Chapter 1: Practice Ground
const ch1 = createPracticeGroundChapter({
  onPracticeHit: () => {
    showToast('🎯 10 GOLD!');
  },
});

// Chapter 2: 10-Second Ola Electric Ride Home to Old Panvel
const ch2 = createScootyHomeChapter({
  onArrivedHome: () => {
    chapterReady = true;
    setSubtitle('Home sweet home 🌿');
    renderControls();
  },
});

// Chapter 3: 16-Second Old Panvel Home Cinema (Dinner -> Overthink in Bed -> Olympic Frame -> Sleep -> Sunrise)
const ch3 = createOldPanvelHomeChapter({
  onBeatChange: (beat) => {
    if (activeIndex !== 2) return;
    focusCameraToChapter(ch3.cameraPreset, true);
    if (beat === 'dinner') {
      setSubtitle('Warm homemade food after evening practice...');
    } else if (beat === 'try-sleep') {
      setSubtitle('Trying to sleep... but late-night overthinking fills her mind.');
    } else if (beat === 'dream-frame') {
      setSubtitle('She stands before her Olympic Gold dream — “I am a Champion!”');
    } else if (beat === 'sleep') {
      setSubtitle('Mind calm, heart steady — peaceful sleep under the stars 🌙');
    } else if (beat === 'sunrise') {
      setSubtitle('05:00 AM — Golden sunrise on Nationals Day 🌅');
    }
  },
  onSequenceComplete: () => {
    chapterReady = true;
    renderControls();
  },
});

// Chapter 4: 17-Second 5 AM Morning Cinema (Auto-Pack -> 3D Ticket -> Mom's Blessing -> Ola Ride to Station)
const ch4 = createMorningBlessingChapter({
  onBeatChange: (beat) => {
    if (activeIndex !== 3) return;
    focusCameraToChapter(ch4.cameraPreset, true);
    if (beat === 'pack') {
      setSubtitle('05:00 AM — Packing clothes & white bow: “I am a Champion!”');
    } else if (beat === 'ticket') {
      setSubtitle('Mumbai → Kolkata → Assam • Tap the 3D ticket to flip it!');
    } else if (beat === 'blessing') {
      setSubtitle('Maa ka Aashirwad & dahi-shakkar — “Go win Gold, Siddhi beta!” 💛');
    } else if (beat === 'station-ride') {
      setSubtitle('Fresh morning scooty ride through nature to the station 🛵');
    }
  },
  onArrivedStation: () => {
    chapterReady = true;
    setSubtitle('Reached Mumbai Station — Assam Nationals Express is ready! 🚂');
    renderControls();
  },
});

// Chapter 5: 15-Second 3D Train Journey (Mumbai -> Night Express -> Howrah Bridge -> Assam)
const ch5 = createTrainJourneyChapter({
  onStopChanged: (stop) => {
    if (activeIndex !== 4) return;
    setSubtitle(`${stop.name} — “${stop.quote}”`);
  },
  onArrivedAssam: () => {
    chapterReady = true;
    setSubtitle('Welcome to Assam — the National Archery Arena awaits! 🏔️');
    renderControls();
  },
});

// Chapter 6: Assam Nationals Arena & "Shoot the Gold" Finale
const ch6 = createAssamArenaChapter({
  onModeChange: (newMode) => {
    controls.enabled = newMode === 'explore';
    focusCameraToChapter(ch6.cameraPreset, true);
    if (newMode === 'shoot') {
      setSubtitle('Aim at the Gold ring — Hold to draw, release to shoot!');
    } else {
      setSubtitle('Assam National Archery Stadium — Quiet mind, aim for Gold!');
    }
    renderControls();
    updateJoystickVisibility();
  },
  onWindChange: (w) => {
    const el = document.getElementById('wind-readout');
    if (el) {
      const dir = w > 0.04 ? '→' : w < -0.04 ? '←' : '•';
      el.textContent = `Wind ${(Math.abs(w) * 4.5).toFixed(1)} ${dir}`;
    }
  },
  onDrawChange: (power) => {
    const fill = document.getElementById('power-fill');
    if (fill) fill.style.width = `${Math.round(power * 100)}%`;
  },
  onShotScored: ({ label, isGold }) => {
    showToast(isGold ? `🏆 ${label}` : `🏹 ${label}`, isGold ? 3000 : 1700);
    renderControls();
  },
  onLetterUnlocked: () => {
    showToast('💌 Good-Luck Letter Unlocked!', 3200);
    renderControls();
  },
});

chapters.push(ch1, ch2, ch3, ch4, ch5, ch6);
chapters.forEach((ch, idx) => {
  ch.group.visible = idx === 0;
  scene.add(ch.group);
});

// --- CHAPTER TRANSITIONS ---
function getResponsivePreset(preset) {
  if (camera.aspect >= 1) return preset;
  // Pull camera back proportionally on portrait screens so characters, ticket & train fit 100%
  const distScale = THREE.MathUtils.clamp(1 / Math.pow(Math.max(0.45, camera.aspect), 0.78), 1, 1.85);
  const offset = preset.position.clone().sub(preset.target).multiplyScalar(distScale);
  return {
    position: preset.target.clone().add(offset),
    target: preset.target.clone(),
  };
}

function focusCameraToChapter(preset, smooth = true) {
  const resp = getResponsivePreset(preset);
  cameraGoalPos.copy(resp.position);
  cameraGoalTarget.copy(resp.target);
  if (smooth) {
    cameraLerpActive = true;
  } else {
    camera.position.copy(resp.position);
    controls.target.copy(resp.target);
    cameraLerpActive = false;
  }
}

function updateJoystickVisibility() {
  const canWalk = activeIndex === 0 || (activeIndex === 5 && ch6.mode === 'explore');
  const introGone = introOverlay.classList.contains('is-hidden');
  joystickZone.classList.toggle('is-hidden', !canWalk || !introGone);
}

function syncPauseButton() {
  const pausable = activeIndex === 1 || activeIndex === 4;
  btnPause.classList.toggle('is-hidden', !pausable);
  if (activeIndex === 1) {
    btnPause.textContent = ch2.playing ? '⏸' : '▶';
    btnPause.setAttribute('aria-label', ch2.playing ? 'Pause' : 'Play');
  } else if (activeIndex === 4) {
    btnPause.textContent = ch5.playing ? '⏸' : '▶';
    btnPause.setAttribute('aria-label', ch5.playing ? 'Pause' : 'Play');
  }
}

function goToChapter(index) {
  if (index < 0 || index >= chapters.length) return;
  const prev = chapters[activeIndex];
  prev.onExit?.();
  prev.group.visible = false;

  activeIndex = index;
  chapterReady = activeIndex === 0 || activeIndex === 5;

  const curr = chapters[activeIndex];
  curr.group.visible = true;
  curr.reset?.();
  curr.onEnter?.();

  controls.enabled = true;
  focusCameraToChapter(curr.cameraPreset, true);

  // Clean one-line initial subtitle
  const initialSubs = [
    'Golden-hour practice — steady breath, purple arrows in the Gold.',
    'Riding her scooty home through the lush green hills 🛵',
    'Warm homemade food after evening practice...',
    '05:00 AM — Packing clothes & white bow: “I am a Champion!”',
    'All aboard from Mumbai — crossing India to Assam Nationals 🚂',
    'Assam National Archery Stadium — Quiet mind, aim for Gold!',
  ];
  setSubtitle(initialSubs[activeIndex]);

  // Update minimal progress dots
  stepperEl.querySelectorAll('.chapter-dot').forEach((dot, i) => {
    dot.classList.toggle('is-active', i === activeIndex);
    dot.setAttribute('aria-current', i === activeIndex ? 'step' : 'false');
  });

  syncPauseButton();
  renderControls();
  updateJoystickVisibility();
}

// Build minimal top chapter dots
JOURNEY_CONFIG.chapters.forEach((ch, idx) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.className = 'chapter-dot';
  dot.title = `${idx + 1}. ${ch.shortLabel}`;
  dot.setAttribute('aria-label', `Chapter ${idx + 1}: ${ch.shortLabel}`);
  dot.addEventListener('click', () => {
    soundEngine.playClick();
    goToChapter(idx);
  });
  stepperEl.appendChild(dot);
});

// ONE SINGLE CLEAN BUTTON PER CHAPTER!
function renderControls() {
  controlsDock.innerHTML = '';

  if (activeIndex === 0) {
    controlsDock.innerHTML = `
      <button type="button" class="btn btn-soft" data-act="practice-shot">🏹 Shoot</button>
      <button type="button" class="btn btn-gold btn-pulse" data-act="next">🛵 Go Home →</button>
    `;
  } else if (activeIndex === 1) {
    controlsDock.innerHTML = `
      <button type="button" class="btn ${chapterReady ? 'btn-gold btn-pulse' : 'btn-soft'}" data-act="next">
        🍛 Enter Home &amp; Eat →
      </button>
    `;
  } else if (activeIndex === 2) {
    controlsDock.innerHTML = `
      <button type="button" class="btn ${chapterReady ? 'btn-gold btn-pulse' : 'btn-soft'}" data-act="next">
        🧳 Wake Up &amp; Pack →
      </button>
    `;
  } else if (activeIndex === 3) {
    controlsDock.innerHTML = `
      <button type="button" class="btn ${chapterReady ? 'btn-gold btn-pulse' : 'btn-soft'}" data-act="next">
        🚂 Board Assam Train →
      </button>
    `;
  } else if (activeIndex === 4) {
    controlsDock.innerHTML = `
      <button type="button" class="btn ${chapterReady ? 'btn-gold btn-pulse' : 'btn-soft'}" data-act="next">
        🏟️ Enter Assam Arena →
      </button>
    `;
  } else if (activeIndex === 5) {
    if (ch6.mode === 'explore') {
      controlsDock.innerHTML = `
        <button type="button" class="btn btn-gold btn-pulse" data-act="enter-shoot">🎯 Shoot the Gold</button>
        ${
          ch6.letterUnlocked
            ? `<button type="button" class="btn btn-gold btn-pulse" data-act="open-letter">💌 Open Good-Luck Letter</button>`
            : `<button type="button" class="btn btn-soft" data-act="open-letter">💌 Letter</button>`
        }
      `;
    } else {
      controlsDock.innerHTML = `
        <span class="shoot-pill">
          <span id="wind-readout">Wind 0.8 →</span>
          <span class="power-bar-track"><span id="power-fill" class="power-bar-fill"></span></span>
        </span>
        <button type="button" class="btn btn-fire" id="btn-draw-fire">🏹 HOLD TO DRAW • RELEASE</button>
        ${
          ch6.letterUnlocked
            ? `<button type="button" class="btn btn-gold btn-pulse" data-act="open-letter">💌 Open Letter</button>`
            : ''
        }
      `;
      const fireBtn = document.getElementById('btn-draw-fire');
      fireBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        ch6.startDraw();
      });
      const doRelease = () => ch6.releaseShot(clock.getElapsedTime());
      fireBtn.addEventListener('pointerup', doRelease);
      fireBtn.addEventListener('pointercancel', doRelease);
    }
  }
}

controlsDock.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-act]');
  if (!btn) return;
  const act = btn.dataset.act;
  if (act === 'next') {
    soundEngine.playClick();
    goToChapter(activeIndex + 1);
  } else if (act === 'practice-shot') {
    ch1.triggerPracticeShot();
  } else if (act === 'enter-shoot') {
    ch6.enterShootMode();
  } else if (act === 'open-letter') {
    openGoodLuckLetter();
  }
});

// Top utilities: Start, Pause, Fullscreen, Mute
btnStartExp.addEventListener('click', () => {
  soundEngine.ensureContext();
  soundEngine.playMorningChime();
  introOverlay.classList.add('is-fading');
  hudTop.classList.remove('is-hidden');
  hudBottom.classList.remove('is-hidden');
  goToChapter(0);
  window.setTimeout(() => {
    introOverlay.classList.add('is-hidden');
    updateJoystickVisibility();
  }, 460);
});

btnPause.addEventListener('click', () => {
  if (activeIndex === 1) ch2.togglePlay();
  else if (activeIndex === 4) ch5.togglePlay();
  syncPauseButton();
});

btnFullscreen.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});

btnMute.addEventListener('click', () => {
  const muted = soundEngine.toggleMute();
  btnMute.textContent = muted ? '🔇' : '🔊';
  btnMute.setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
});

// --- KEYBOARD & TOUCH JOYSTICK ---
const keysPressed = new Set();
window.addEventListener('keydown', (e) => {
  if (letterDialog.open) return;
  keysPressed.add(e.key.toLowerCase());
  if (e.code === 'Space' && activeIndex === 5 && ch6.mode === 'shoot') {
    e.preventDefault();
    ch6.startDraw();
  }
});
window.addEventListener('keyup', (e) => {
  keysPressed.delete(e.key.toLowerCase());
  if (e.code === 'Space' && activeIndex === 5 && ch6.mode === 'shoot') {
    ch6.releaseShot(clock.getElapsedTime());
  }
});

const joystickVec = { x: 0, z: 0 };
let joyPointerId = null;

function updateJoystickFromEvent(e) {
  const rect = joystickBase.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const maxR = rect.width * 0.36;
  const dx = e.clientX - cx;
  const dy = e.clientY - cy;
  const dist = Math.hypot(dx, dy);
  const clamped = Math.min(dist, maxR);
  const angle = Math.atan2(dy, dx);
  const ox = Math.cos(angle) * clamped;
  const oy = Math.sin(angle) * clamped;
  joystickKnob.style.transform = `translate(calc(-50% + ${ox}px), calc(-50% + ${oy}px))`;
  joystickVec.x = -(ox / maxR);
  joystickVec.z = -(oy / maxR);
}

joystickBase.addEventListener('pointerdown', (e) => {
  joyPointerId = e.pointerId;
  joystickBase.setPointerCapture(e.pointerId);
  updateJoystickFromEvent(e);
});
joystickBase.addEventListener('pointermove', (e) => {
  if (e.pointerId === joyPointerId) updateJoystickFromEvent(e);
});
const resetJoystick = (e) => {
  if (e.pointerId !== joyPointerId) return;
  joyPointerId = null;
  joystickVec.x = 0;
  joystickVec.z = 0;
  joystickKnob.style.transform = 'translate(-50%, -50%)';
};
joystickBase.addEventListener('pointerup', resetJoystick);
joystickBase.addEventListener('pointercancel', resetJoystick);

// --- 3D POINTER INTERACTION ---
const raycaster = new THREE.Raycaster();
const ndc = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  if (activeIndex === 5 && ch6.mode === 'shoot') {
    const rect = renderer.domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    ch6.setAimNormalized(-nx, ny);
    ch6.startDraw();
  }
});

renderer.domElement.addEventListener('pointermove', (e) => {
  const rect = renderer.domElement.getBoundingClientRect();
  const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

  if (activeIndex === 3 && ch4.beat === 'ticket') {
    ch4.setPointer(nx, ny);
  } else if (activeIndex === 5 && ch6.mode === 'shoot') {
    ch6.setAimNormalized(-nx, ny);
  }
});

renderer.domElement.addEventListener('pointerup', (e) => {
  if (activeIndex === 5 && ch6.mode === 'shoot') {
    ch6.releaseShot(clock.getElapsedTime());
    return;
  }

  if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 8) return;

  const rect = renderer.domElement.getBoundingClientRect();
  ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  raycaster.setFromCamera(ndc, camera);

  const curr = chapters[activeIndex];
  if (curr.getInteractiveObjects) {
    const hits = raycaster.intersectObjects(curr.getInteractiveObjects(), true);
    if (hits.length > 0) {
      curr.handlePointerHit?.(hits[0].object);
    }
  }
});

window.addEventListener('resize', () => {
  const w = mount.clientWidth;
  const h = Math.max(1, mount.clientHeight);
  updateResponsiveFov(w, h);
  renderer.setSize(w, h);
  if (!userOrbiting && chapters[activeIndex]) {
    focusCameraToChapter(chapters[activeIndex].cameraPreset, true);
  }
});

// --- MAIN 60FPS ANIMATION LOOP ---
const clock = new THREE.Clock();

function getMovementInput() {
  let mx = joystickVec.x;
  let mz = joystickVec.z;
  if (keysPressed.has('w') || keysPressed.has('arrowup')) mz += 1;
  if (keysPressed.has('s') || keysPressed.has('arrowdown')) mz -= 1;
  if (keysPressed.has('a') || keysPressed.has('arrowleft')) mx += 1;
  if (keysPressed.has('d') || keysPressed.has('arrowright')) mx -= 1;
  const len = Math.hypot(mx, mz);
  if (len > 1) {
    mx /= len;
    mz /= len;
  }
  return { moveX: mx, moveZ: mz };
}

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  const curr = chapters[activeIndex];
  curr.update(dt, elapsed, getMovementInput());

  const atmo = curr.atmosphere;
  const blend = Math.min(1, dt * 3.2);
  skyUniforms.uTop.value.lerp(atmo.skyTop, blend);
  skyUniforms.uBottom.value.lerp(atmo.skyBottom, blend);
  scene.fog.color.lerp(atmo.fogColor, blend);
  sunLight.color.lerp(atmo.sunColor, blend);
  sunLight.intensity = THREE.MathUtils.lerp(sunLight.intensity, atmo.sunIntensity, blend);
  sunLight.position.lerp(atmo.sunPos, blend);
  hemiLight.color.lerp(atmo.ambientColor, blend);
  hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, atmo.ambientIntensity, blend);

  const isFollowingVehicle =
    (activeIndex === 1 || (activeIndex === 3 && ch4.beat === 'station-ride') || activeIndex === 4) &&
    !userOrbiting;

  if (isFollowingVehicle) {
    const goal = getResponsivePreset(curr.cameraPreset);
    camera.position.lerp(goal.position, Math.min(1, dt * 3.8));
    controls.target.lerp(goal.target, Math.min(1, dt * 4.8));
  } else if (activeIndex === 5 && ch6.mode === 'shoot') {
    const goal = getResponsivePreset(ch6.cameraPreset);
    camera.position.lerp(goal.position, Math.min(1, dt * 6.5));
    controls.target.lerp(goal.target, Math.min(1, dt * 7.5));
  } else if (cameraLerpActive) {
    camera.position.lerp(cameraGoalPos, Math.min(1, dt * 4.2));
    controls.target.lerp(cameraGoalTarget, Math.min(1, dt * 4.8));
    if (camera.position.distanceTo(cameraGoalPos) < 0.08) {
      cameraLerpActive = false;
    }
  }

  controls.update();
  renderer.render(scene, camera);
}

focusCameraToChapter(ch1.cameraPreset, false);
animate();
