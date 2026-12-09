import * as THREE from 'three';
import { createArrowMesh, createSiddhiArcher } from '../models/siddhiArcher.js';
import { createFriendSupporter } from '../models/friendSupporter.js';
import {
  createArcheryTargetStand,
  createButterflyFlock,
  createCelebrationSystem,
  createDioramaIsland,
  createStylizedCloud,
  createStylizedTree,
  createWildflowerPatch,
  createWindFlag,
} from '../models/props.js';
import { createSignboardTexture } from '../utils/textures.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * CHAPTER 5: Assam Nationals Archery Arena + Movable 3D Siddhi + Playable "Shoot the Gold" Finale!
 * - Grand Pixar miniature National Archery Stadium surrounded by misty Assam emerald hills
 * - Cheering miniature stadium spectators that jump with excitement on Gold hits!
 * - Mode 1 ('explore'): Walk Siddhi around the stadium (WASD / Joystick), orbit 360°, try poses
 * - Mode 2 ('shoot'): Playable "Shoot the Gold" over-the-shoulder archery mini-game with wind,
 *   breathing sway, interactive bow draw + release, parabolic arrow flight, scoring, fireworks,
 *   Victory Gold Medal celebration, and unlockable personal Good-Luck Letter!
 */
export function createAssamArenaChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter5_AssamArena';

  // Grand lush stadium diorama island
  const island = createDioramaIsland(18.5, '#47a651', 0x6f4b2c);
  group.add(island);

  // Crisp white shooting lane markings
  const shootingLine = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 0.18),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 })
  );
  shootingLine.rotation.x = -Math.PI / 2;
  shootingLine.position.set(0, 0.015, -5.2);
  group.add(shootingLine);

  // Subtle golden champion carpet beneath Siddhi's shooting box
  const laneCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x162952, roughness: 0.85 })
  );
  laneCarpet.rotation.x = -Math.PI / 2;
  laneCarpet.position.set(0, 0.014, -6.5);
  group.add(laneCarpet);

  // --- STADIUM GRANDSTANDS + CHEERING MINIATURE SPECTATORS ---
  const spectators = [];
  const standMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x162952, roughness: 0.45 });
  const crowdColors = [0xef4444, 0x3b82f6, 0xfacc15, 0x10b981, 0xf97316, 0xa855f7, 0xffffff];

  [-1, 1].forEach((side) => {
    const stand = new THREE.Group();
    stand.position.set(side * 12.6, 0, 1.2);
    stand.rotation.y = side * -0.14;

    // 3 tiered bleachers
    for (let tier = 0; tier < 3; tier++) {
      const step = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.75, 13.5), standMat);
      step.position.set(side * tier * 1.15, 0.38 + tier * 0.72, 0);
      step.castShadow = true;
      step.receiveShadow = true;
      stand.add(step);

      // Cute stylized cheering spectators along each tier
      for (let p = -5.5; p <= 5.5; p += 1.35) {
        const fan = new THREE.Group();
        const shirtColor = crowdColors[Math.floor((Math.abs(p * 3 + tier * 7) % crowdColors.length))];
        const body = new THREE.Mesh(
          new THREE.CapsuleGeometry(0.18, 0.36, 6, 8),
          new THREE.MeshStandardMaterial({ color: shirtColor, roughness: 0.6 })
        );
        body.position.y = 0.28;
        fan.add(body);
        const head = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 10, 10),
          new THREE.MeshStandardMaterial({ color: 0xe8b58e, roughness: 0.6 })
        );
        head.position.y = 0.66;
        fan.add(head);

        const baseY = 0.78 + tier * 0.72;
        fan.position.set(side * (tier * 1.15 - 0.15), baseY, p + (tier % 2) * 0.3);
        stand.add(fan);
        spectators.push({ mesh: fan, baseY, phase: Math.random() * Math.PI * 2 });
      }
    }

    // Stadium canopy roof
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 14.2), roofMat);
    canopy.position.set(side * 1.2, 4.6, 0);
    canopy.rotation.z = side * 0.12;
    canopy.castShadow = true;
    stand.add(canopy);

    // Side stadium ribbon banner: "GO SIDDHI! ★ ASSAM NATIONALS"
    const sideBannerTex = createSignboardTexture(
      'ASSAM NATIONALS',
      'GO SIDDHI! AIM FOR GOLD!',
      '#facc15',
      '#0f2049'
    );
    const sideBanner = new THREE.Mesh(
      new THREE.PlaneGeometry(12.2, 1.35),
      new THREE.MeshStandardMaterial({ map: sideBannerTex, roughness: 0.4 })
    );
    sideBanner.position.set(side * -0.78, 0.9, 0);
    sideBanner.rotation.y = side * -Math.PI / 2;
    stand.add(sideBanner);

    group.add(stand);
  });

  // --- TOWERING CHAMPIONSHIP ARCH BEHIND TARGETS ---
  const archGroup = new THREE.Group();
  archGroup.position.set(0, 0, 12.2);
  const pillarMat = new THREE.MeshStandardMaterial({
    color: 0x162952,
    roughness: 0.4,
    metalness: 0.35,
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.26,
    metalness: 0.8,
  });

  [-7.2, 7.2].forEach((px) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.35, 6.2, 12), pillarMat);
    p.position.set(px, 3.1, 0);
    p.castShadow = true;
    archGroup.add(p);

    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), goldTrimMat);
    finial.position.set(px, 6.35, 0);
    archGroup.add(finial);
  });

  const mainBannerTex = createSignboardTexture(
    'ALL-INDIA NATIONAL ARCHERY • ASSAM',
    'GO SIDDHI! ★ SHOOT FOR GOLD ★',
    '#facc15',
    '#0d1f47'
  );
  const mainBanner = new THREE.Mesh(
    new THREE.BoxGeometry(14.8, 2.35, 0.32),
    [
      goldTrimMat,
      goldTrimMat,
      goldTrimMat,
      goldTrimMat,
      new THREE.MeshStandardMaterial({ map: mainBannerTex, roughness: 0.35 }),
      new THREE.MeshStandardMaterial({ map: mainBannerTex, roughness: 0.35 }),
    ]
  );
  mainBanner.position.set(0, 5.4, 0);
  mainBanner.castShadow = true;
  archGroup.add(mainBanner);
  group.add(archGroup);

  // --- CHAMPIONSHIP TARGETS (Center hero target + flanking targets) ---
  const heroTarget = createArcheryTargetStand(1.32);
  heroTarget.group.position.set(0, 0, 8.6);
  group.add(heroTarget.group);

  // Subtle golden championship ring glowing softly behind center target
  const targetHalo = new THREE.Mesh(
    new THREE.RingGeometry(1.06, 1.2, 36),
    new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    })
  );
  targetHalo.position.set(0, 1.38 * 1.32, 8.38);
  group.add(targetHalo);

  [-4.2, 4.2].forEach((tx) => {
    const sideT = createArcheryTargetStand(1.08);
    sideT.group.position.set(tx, 0, 8.6);
    group.add(sideT.group);
  });

  // Championship Assam wind flags
  const windFlags = [
    createWindFlag(0xfacc15),
    createWindFlag(0x10b981),
    createWindFlag(0xf97316),
    createWindFlag(0x38bdf8),
  ];
  windFlags[0].group.position.set(-7.6, 0, 6.2);
  windFlags[1].group.position.set(7.6, 0, 6.2);
  windFlags[2].group.position.set(-7.6, 0, -4.5);
  windFlags[3].group.position.set(7.6, 0, -4.5);
  windFlags.forEach((f) => group.add(f.group));

  // Lush Assam emerald hills & pines framing the stadium background
  [
    [-16, 18, 8.5, 6.8, 0x15803d],
    [-4, 22, 11, 8.2, 0x16a34a],
    [10, 20, 10, 7.6, 0x15803d],
    [19, 14, 7.5, 5.4, 0x22c55e],
  ].forEach(([x, z, r, h, col]) => {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.88 })
    );
    hill.position.set(x, h * 0.5 - 1.2, z);
    group.add(hill);
  });

  [
    [-10.5, 11.5, 1.15],
    [10.5, 11.5, 1.2],
    [-14.5, -6.5, 1.05],
    [14.5, -6.5, 1.0],
  ].forEach(([x, z, s]) => {
    const pine = createStylizedTree('pine', s);
    pine.position.set(x, 0, z);
    group.add(pine);
  });

  const clouds = [
    createStylizedCloud(1.5, 0xffffff),
    createStylizedCloud(1.2, 0xf0fdf4),
    createStylizedCloud(1.4, 0xfffbeb),
  ];
  clouds[0].position.set(-14, 12, 12);
  clouds[1].position.set(13, 13.5, 14);
  clouds[2].position.set(0, 14.5, 20);
  clouds.forEach((c) => group.add(c));

  // Lush Assam wildflowers & fluttering valley butterflies
  const assamFlowersL = createWildflowerPatch(18, 4.2);
  assamFlowersL.position.set(-10.2, 0, -7.2);
  group.add(assamFlowersL);
  const assamFlowersR = createWildflowerPatch(18, 4.2);
  assamFlowersR.position.set(10.2, 0, -7.2);
  group.add(assamFlowersR);
  const butterflies = createButterflyFlock(9, 18);
  group.add(butterflies.group);

  // --- SIDDHI (Movable in Explore mode, Shooter in Shoot the Gold mode!) ---
  const siddhi = createSiddhiArcher();
  siddhi.root.position.set(0, 0, -5.8);
  siddhi.root.rotation.y = 0;
  group.add(siddhi.root);

  // --- YOU — cheering her on right from the Assam stadium sideline! ---
  const supporter = createFriendSupporter();
  supporter.root.position.set(2.55, 0, -4.35);
  supporter.root.rotation.y = -0.52;
  group.add(supporter.root);

  const celebration = createCelebrationSystem();
  group.add(celebration.group);

  // --- GAMEPLAY & INTERACTION STATE ---
  let mode = 'explore'; // 'explore' | 'shoot'
  let isDrawing = false;
  let drawPower = 0;
  let aimOffsetX = 0; // player cursor/stick aim in target plane (-1.2 .. 1.2)
  let aimOffsetY = 0;
  let windX = 0.22; // gentle sideways breeze
  let totalScore = 0;
  let shotsFired = 0;
  let bestScore = 0;
  let letterUnlocked = false;
  let crowdCheerTimer = 0;
  const flyingArrows = [];

  // Visual 3D aim indicator ring projected on target plane during Shoot mode
  const reticleRing = new THREE.Mesh(
    new THREE.RingGeometry(0.065, 0.095, 24),
    new THREE.MeshBasicMaterial({
      color: 0x38f9d7,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.92,
      depthTest: false,
    })
  );
  const reticleDot = new THREE.Mesh(
    new THREE.CircleGeometry(0.022, 12),
    new THREE.MeshBasicMaterial({ color: 0xfacc15, depthTest: false })
  );
  const reticleGroup = new THREE.Group();
  reticleGroup.add(reticleRing, reticleDot);
  reticleGroup.visible = false;
  group.add(reticleGroup);

  function rollWind() {
    windX = (Math.random() - 0.5) * 0.44;
    callbacks.onWindChange?.(windX);
  }

  function enterShootMode() {
    mode = 'shoot';
    isDrawing = false;
    drawPower = 0;
    aimOffsetX = 0;
    aimOffsetY = 0;
    siddhi.root.position.set(0, 0, -5.8);
    siddhi.root.rotation.y = 0;
    siddhi.setBowVisible(true);
    siddhi.setMode('aim');
    siddhi.setDrawAmount(0.25, true);
    reticleGroup.visible = true;
    rollWind();
    soundEngine.playClick();
    callbacks.onModeChange?.('shoot');
  }

  function enterExploreMode() {
    mode = 'explore';
    isDrawing = false;
    drawPower = 0;
    reticleGroup.visible = false;
    siddhi.setMode('idle');
    siddhi.setDrawAmount(0, false);
    callbacks.onModeChange?.('explore');
  }

  function setAimNormalized(nx, ny) {
    // Map normalized screen/touch aim (-1..1) onto generous range around target face
    aimOffsetX = THREE.MathUtils.clamp(nx * 1.1, -1.15, 1.15);
    aimOffsetY = THREE.MathUtils.clamp(ny * 1.1, -1.15, 1.15);
  }

  function startDraw() {
    if (mode !== 'shoot' || isDrawing || flyingArrows.length > 0) return;
    isDrawing = true;
    drawPower = 0.2;
    siddhi.setMode('draw');
    soundEngine.playBowDraw();
  }

  function releaseShot(elapsed = 0) {
    if (mode !== 'shoot' || !isDrawing) return;
    isDrawing = false;

    const power = THREE.MathUtils.clamp(drawPower, 0.35, 1);
    const swayAmt = 0.22 * (1 - power * 0.65);
    const swayX = Math.sin(elapsed * 2.5) * swayAmt;
    const swayY = Math.cos(elapsed * 1.9) * swayAmt * 0.75;

    // Gentle wind drift + slight gravity drop if under-drawn
    const targetCenterY = 1.38 * 1.32;
    const targetZ = 8.6 - 0.125 * 1.32;

    const landX = aimOffsetX + swayX + windX * 0.55;
    const landY = targetCenterY + aimOffsetY + swayY - (1 - power) * 0.48;

    const start = siddhi.getArrowLaunchTransform().position;
    group.worldToLocal(start);

    const arrow = createArrowMesh(0.92, 0x7c3aed);
    arrow.position.copy(start);
    group.add(arrow);

    flyingArrows.push({
      mesh: arrow,
      start: start.clone(),
      end: new THREE.Vector3(landX, landY, targetZ),
      t: 0,
      duration: 0.58,
      landX,
      landY: landY - targetCenterY,
    });

    siddhi.setDrawAmount(0, false);
    siddhi.setMode('release');
    drawPower = 0;
    soundEngine.playBowRelease();
    callbacks.onDrawChange?.(0);
  }

  function evaluateHit(localX, localY) {
    const dist = Math.hypot(localX, localY);
    const maxR = heroTarget.targetRadius;
    const norm = dist / maxR;

    let score = 0;
    let label = 'MISS';
    if (norm <= 0.12) {
      score = 10;
      label = '10X GOLD BULLSEYE!';
    } else if (norm <= 1.04) {
      score = Math.max(1, Math.min(10, Math.ceil((1 - norm) * 10)));
      label = score >= 9 ? `${score} — PURE GOLD!` : `${score} POINTS`;
    }

    shotsFired++;
    totalScore += score;
    bestScore = Math.max(bestScore, score);
    soundEngine.playTargetHit(score);

    const isGold = score >= 9;
    supporter.cheer(isGold ? 3.8 : 2.5, isGold ? 1 : null);
    if (isGold || shotsFired >= 3) {
      crowdCheerTimer = 4.2;
      siddhi.setMedalVisible(true);
      if (isGold) {
        soundEngine.playVictoryFanfare();
        celebration.burst(new THREE.Vector3(0, 3.8, 7.6), 95);
        celebration.burst(new THREE.Vector3(-4.5, 5.2, 8.8), 65);
        celebration.burst(new THREE.Vector3(4.5, 5.2, 8.8), 65);
        siddhi.setMode('celebrate');
      }
      if (!letterUnlocked) {
        letterUnlocked = true;
        callbacks.onLetterUnlocked?.();
      }
    }

    callbacks.onShotScored?.({
      score,
      label,
      isGold,
      shotsFired,
      totalScore,
      bestScore,
      letterUnlocked,
    });

    rollWind();
    // Ready next arrow if staying in shoot mode
    window.setTimeout(() => {
      if (mode === 'shoot' && !isDrawing) {
        siddhi.setMode('aim');
        siddhi.setDrawAmount(0.25, true);
      }
    }, isGold ? 1850 : 900);
  }

  function triggerCelebration() {
    crowdCheerTimer = 4.0;
    siddhi.setMedalVisible(true);
    siddhi.setMode('celebrate');
    supporter.cheer(3.6, 3);
    soundEngine.playVictoryFanfare();
    celebration.burst(siddhi.root.position.clone().add(new THREE.Vector3(0, 2.8, 0)), 80);
    celebration.burst(new THREE.Vector3(0, 5.0, 8.2), 70);
  }

  function setPose(pose) {
    if (pose === 'celebrate') {
      triggerCelebration();
      return;
    }
    if (pose === 'aim') {
      siddhi.setMode('draw');
      siddhi.setDrawAmount(0.95, true);
      soundEngine.playBowDraw();
    } else {
      siddhi.setMode(pose);
      siddhi.setDrawAmount(0, false);
    }
  }

  function getCameraPreset() {
    if (mode === 'shoot') {
      // Iconic over-the-shoulder angle right behind Siddhi's white compound bow!
      const zoom = drawPower * 0.95;
      return {
        position: new THREE.Vector3(-1.35 + aimOffsetX * 0.25, 2.08 + aimOffsetY * 0.12, -8.55 + zoom),
        target: new THREE.Vector3(aimOffsetX * 0.5, 1.82 + aimOffsetY * 0.4, 8.2),
      };
    }
    return {
      position: new THREE.Vector3(-6.2, 5.4, -13.2),
      target: new THREE.Vector3(0, 1.6, 1.2),
    };
  }

  function onEnter() {
    mode = 'explore';
    isDrawing = false;
    drawPower = 0;
    reticleGroup.visible = false;
    siddhi.root.position.set(0, 0, -5.8);
    siddhi.root.rotation.y = 0;
    siddhi.setBowVisible(true);
    siddhi.setMode('wave');
    rollWind();
    // Welcoming firework puff on arriving in Assam!
    celebration.burst(new THREE.Vector3(0, 5.2, 8.5), 55);
  }

  function update(dt, elapsed, input = { moveX: 0, moveZ: 0 }) {
    windFlags.forEach((f) => f.update(elapsed, 0.7 + Math.abs(windX) * 2.2));
    clouds.forEach((c, idx) => {
      c.position.x += Math.sin(elapsed * 0.1 + idx) * dt * 0.15;
    });
    targetHalo.rotation.z = elapsed * 0.35;
    butterflies.update(elapsed);

    // Animated cheering stadium crowd!
    if (crowdCheerTimer > 0) crowdCheerTimer = Math.max(0, crowdCheerTimer - dt);
    const cheerBoost = crowdCheerTimer > 0 ? 1 : 0.16;
    spectators.forEach((sp) => {
      sp.mesh.position.y =
        sp.baseY + Math.abs(Math.sin(elapsed * (crowdCheerTimer > 0 ? 9.5 : 2.6) + sp.phase)) * 0.36 * cheerBoost;
    });

    if (mode === 'shoot') {
      if (isDrawing) {
        drawPower = Math.min(1, drawPower + dt * 0.82);
        siddhi.setDrawAmount(drawPower, true);
        callbacks.onDrawChange?.(drawPower);
      }
      // Project dynamic aim reticle with breathing sway onto the target plane
      const targetCenterY = 1.38 * 1.32;
      const swayAmt = 0.22 * (1 - drawPower * 0.65);
      const rx = aimOffsetX + Math.sin(elapsed * 2.5) * swayAmt;
      const ry = targetCenterY + aimOffsetY + Math.cos(elapsed * 1.9) * swayAmt * 0.75;
      reticleGroup.position.set(rx, ry, 8.32);
      const rScale = 1.25 - drawPower * 0.55;
      reticleRing.scale.setScalar(rScale);
      siddhi.state.aimPitch = THREE.MathUtils.clamp(aimOffsetY * 0.18, -0.25, 0.25);
    } else {
      // Explore & walk Siddhi freely around the National stadium!
      const speed = 4.0;
      const moving = Math.hypot(input.moveX, input.moveZ) > 0.08;
      if (moving) {
        siddhi.root.position.x += input.moveX * speed * dt;
        siddhi.root.position.z += input.moveZ * speed * dt;
        siddhi.root.position.x = THREE.MathUtils.clamp(siddhi.root.position.x, -9.2, 9.2);
        siddhi.root.position.z = THREE.MathUtils.clamp(siddhi.root.position.z, -11.5, 5.5);
        const angle = Math.atan2(input.moveX, input.moveZ);
        let diff = angle - siddhi.root.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        siddhi.root.rotation.y += diff * Math.min(1, dt * 11);
        if (siddhi.state.mode !== 'idle') siddhi.setMode('idle');
      }
      siddhi.update(dt, elapsed, moving);
    }

    if (mode === 'shoot') {
      siddhi.update(dt, elapsed, false);
    }
    supporter.update(dt, elapsed);

    // Update flying competition arrows
    for (let i = flyingArrows.length - 1; i >= 0; i--) {
      const fa = flyingArrows[i];
      fa.t += dt / fa.duration;
      const u = Math.min(1, fa.t);
      const pos = new THREE.Vector3().lerpVectors(fa.start, fa.end, u);
      pos.y += Math.sin(u * Math.PI) * 0.45;
      const nu = Math.min(1, u + 0.04);
      const nextPos = new THREE.Vector3().lerpVectors(fa.start, fa.end, nu);
      nextPos.y += Math.sin(nu * Math.PI) * 0.45;

      fa.mesh.position.copy(pos);
      if (nu > u) fa.mesh.lookAt(nextPos);

      if (fa.t >= 1) {
        group.remove(fa.mesh);
        if (Math.hypot(fa.landX, fa.landY) <= heroTarget.targetRadius * 1.12) {
          const stuck = createArrowMesh(0.88, 0x7c3aed);
          stuck.position.set(fa.landX / 1.32, fa.landY / 1.32, -0.78);
          heroTarget.stuckArrows.add(stuck);
        }
        flyingArrows.splice(i, 1);
        evaluateHit(fa.landX, fa.landY);
      }
    }

    celebration.update(dt);
  }

  return {
    group,
    siddhi,
    atmosphere: {
      skyTop: new THREE.Color('#2d9cdb'),
      skyBottom: new THREE.Color('#e2fbe8'),
      fogColor: new THREE.Color('#c2ebd6'),
      sunColor: new THREE.Color('#fff5d6'),
      sunIntensity: 2.3,
      sunPos: new THREE.Vector3(-12, 18, 12),
      ambientColor: new THREE.Color('#e6f9ef'),
      ambientIntensity: 1.05,
    },
    get cameraPreset() {
      return getCameraPreset();
    },
    get mode() {
      return mode;
    },
    get letterUnlocked() {
      return letterUnlocked;
    },
    enterShootMode,
    enterExploreMode,
    setAimNormalized,
    startDraw,
    releaseShot,
    triggerCelebration,
    setPose,
    onEnter,
    update,
  };
}
