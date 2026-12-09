import * as THREE from 'three';
import { createArrowMesh, createSiddhiArcher } from '../models/siddhiArcher.js';
import { createFriendSupporter } from '../models/friendSupporter.js';
import {
  createArcheryTargetStand,
  createButterflyFlock,
  createCelebrationSystem,
  createDioramaIsland,
  createQuoteSignboard,
  createStylizedCloud,
  createStylizedTree,
  createWildflowerPatch,
  createWindFlag,
} from '../models/props.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * CHAPTER 1: Golden-Hour Evening Practice Ground (Mumbai)
 * Inspired by Siddhi's sunset practice photo & tight gold bullseye grouping!
 * - Walk Siddhi freely around the ground (WASD / Arrows / Touch Joystick)
 * - Orbit camera 360° around her
 * - Take interactive practice shots straight into the Gold ring!
 */
export function createPracticeGroundChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter1_PracticeGround';

  // Floating stylized Pixar diorama island
  const island = createDioramaIsland(15.5, '#5da649', 0x8b5a34);
  group.add(island);

  // Shooting line painted across grass
  const lineMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(13.5, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xfff8e7, roughness: 0.7 })
  );
  lineMesh.rotation.x = -Math.PI / 2;
  lineMesh.position.set(0, 0.015, -4.6);
  group.add(lineMesh);

  // Warm sunset glowing sun sphere + halo over the far trees
  const sunGroup = new THREE.Group();
  sunGroup.position.set(0, 8.8, 25);
  const sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(2.8, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xffd166 })
  );
  sunGroup.add(sunDisc);
  const sunHalo = new THREE.Mesh(
    new THREE.SphereGeometry(4.1, 24, 24),
    new THREE.MeshBasicMaterial({
      color: 0xff8c42,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    })
  );
  sunGroup.add(sunHalo);
  group.add(sunGroup);

  // Row of 5 authentic archery target stands (mirroring her sunset photo!)
  const targets = [];
  const targetXs = [-6.2, -3.1, 0, 3.1, 6.2];
  targetXs.forEach((tx, idx) => {
    const t = createArcheryTargetStand(idx === 2 ? 1.15 : 1.0);
    t.group.position.set(tx, 0, 7.6);
    group.add(t.group);
    targets.push(t);
  });

  // Pre-seed 2 tight purple-fletched practice arrows in the center gold ring (just like her photo!)
  const centerTarget = targets[2];
  [
    [-0.06, 0.04],
    [0.05, -0.05],
  ].forEach(([ox, oy]) => {
    const stuck = createArrowMesh(0.88, 0x7c3aed);
    stuck.position.set(ox, oy, -0.78);
    stuck.rotation.set(0.03, -0.04, 0);
    centerTarget.stuckArrows.add(stuck);
  });

  // Safety backstop hedge & wooden fence behind targets
  const fenceMat = new THREE.MeshStandardMaterial({ color: 0x6b4528, roughness: 0.88 });
  for (let i = -5; i <= 5; i++) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.5, 0.16), fenceMat);
    post.position.set(i * 1.9, 0.75, 10.6);
    post.castShadow = true;
    group.add(post);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(19.5, 0.14, 0.12), fenceMat);
  rail.position.set(0, 1.2, 10.6);
  group.add(rail);

  // Stylized Mumbai trees & palms framing the golden field
  const treeCoords = [
    ['round', -11.5, 5.2, 1.25],
    ['palm', -10.5, -1.5, 1.15],
    ['round', -9.2, 9.2, 1.05],
    ['round', 11.4, 5.5, 1.3],
    ['palm', 10.6, -2.2, 1.1],
    ['round', 9.2, 9.4, 1.0],
    ['round', -12.4, -5.8, 0.9],
    ['round', 12.1, -6.2, 0.95],
  ];
  treeCoords.forEach(([type, x, z, s]) => {
    const tree = createStylizedTree(type, s);
    tree.position.set(x, 0, z);
    tree.rotation.y = x * 0.7;
    group.add(tree);
  });

  // Lush nature backdrop hills & wildflower meadows framing the golden field
  [
    [-14, 20, 10, 6.2, 0x3b8644],
    [0, 23, 13, 7.6, 0x2f753b],
    [14, 19, 10, 6.4, 0x3f8f49],
  ].forEach(([bx, bz, r, h, col]) => {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })
    );
    hill.position.set(bx, h * 0.5 - 1.0, bz);
    group.add(hill);
  });

  const meadowLeft = createWildflowerPatch(18, 4.2);
  meadowLeft.position.set(-9.4, 0, 1.8);
  group.add(meadowLeft);

  const meadowRight = createWildflowerPatch(18, 4.2);
  meadowRight.position.set(9.4, 0, 1.8);
  group.add(meadowRight);

  const butterflies = createButterflyFlock(8, 15);
  group.add(butterflies.group);

  // Fluttering wind flags
  const windFlags = [
    createWindFlag(0xf97316),
    createWindFlag(0xfacc15),
  ];
  windFlags[0].group.position.set(-7.8, 0, 2.2);
  windFlags[1].group.position.set(7.8, 0, 2.2);
  windFlags.forEach((f) => group.add(f.group));

  // Cozy wooden athlete bench + open equipment duffel on the left
  const benchGroup = new THREE.Group();
  benchGroup.position.set(-5.8, 0, -5.5);
  benchGroup.rotation.y = 0.35;
  const benchMat = new THREE.MeshStandardMaterial({ color: 0x8d5832, roughness: 0.8 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.65), benchMat);
  seat.position.y = 0.52;
  seat.castShadow = true;
  benchGroup.add(seat);
  [-0.9, 0.9].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.52, 0.55), benchMat);
    leg.position.set(lx, 0.26, 0);
    benchGroup.add(leg);
  });
  // Water bottle on bench
  const bottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.08, 0.34, 12),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.2 })
  );
  bottle.position.set(0.75, 0.75, 0);
  benchGroup.add(bottle);
  group.add(benchGroup);

  // Inspirational ground signboard
  const board = createQuoteSignboard('MUMBAI PRACTICE', 'AIM STEADY. OWN THE GOLD.', 0.82, '#fbbf24');
  board.position.set(7.2, 0, -4.5);
  board.rotation.y = -0.55;
  group.add(board);

  // Soft sunset clouds
  const clouds = [
    createStylizedCloud(1.3, 0xffd7ba),
    createStylizedCloud(1.0, 0xffe5c8),
    createStylizedCloud(1.2, 0xffc8a2),
  ];
  clouds[0].position.set(-12, 10.5, 8);
  clouds[1].position.set(11, 11.4, 10);
  clouds[2].position.set(1, 12.2, 14);
  clouds.forEach((c) => group.add(c));

  // Floating golden sunset dust motes
  const moteCount = 90;
  const motePos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    motePos[i * 3] = (Math.random() - 0.5) * 24;
    motePos[i * 3 + 1] = 0.4 + Math.random() * 5.2;
    motePos[i * 3 + 2] = (Math.random() - 0.5) * 20;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      color: 0xffdf80,
      size: 0.14,
      transparent: true,
      opacity: 0.68,
    })
  );
  group.add(motes);

  // SIDDHI — movable 3D character!
  const siddhi = createSiddhiArcher();
  siddhi.root.position.set(0, 0, -5.2);
  siddhi.root.rotation.y = 0; // facing +Z toward targets
  group.add(siddhi.root);

  // YOU — cheering supporter friend on the sideline!
  const supporter = createFriendSupporter();
  supporter.root.position.set(-2.55, 0, -4.35);
  supporter.root.rotation.y = 0.48;
  group.add(supporter.root);

  // Mini celebration sparkles for practice bullseyes
  const celebration = createCelebrationSystem();
  group.add(celebration.group);

  // Flying arrows state
  const flyingArrows = [];
  let practiceShotPhase = 0; // 0 = idle, 1 = drawing, 2 = cooldown
  let practiceShotTimer = 0;
  let practiceShotsTaken = 0;

  function triggerPracticeShot() {
    if (practiceShotPhase !== 0) return;
    // Gently face the center target
    const targetWorld = new THREE.Vector3(0, 1.58, 7.45);
    const dx = targetWorld.x - siddhi.root.position.x;
    const dz = targetWorld.z - siddhi.root.position.z;
    siddhi.root.rotation.y = Math.atan2(dx, dz);

    practiceShotPhase = 1;
    practiceShotTimer = 0;
    siddhi.setMode('draw');
    siddhi.setDrawAmount(1, true);
    soundEngine.playBowDraw();
  }

  function launchPracticeArrow() {
    const start = siddhi.getArrowLaunchTransform().position;
    // Convert world start into chapter local space
    group.worldToLocal(start);

    // Slight natural grouping spread right inside the gold 9-10 ring!
    const spreadX = (Math.random() - 0.5) * 0.2;
    const spreadY = (Math.random() - 0.5) * 0.2;
    const end = new THREE.Vector3(spreadX, 1.58 + spreadY, 7.42);

    const arrow = createArrowMesh(0.92, 0x7c3aed);
    arrow.position.copy(start);
    group.add(arrow);

    flyingArrows.push({
      mesh: arrow,
      start: start.clone(),
      end,
      t: 0,
      duration: 0.52,
      spreadX,
      spreadY,
    });

    siddhi.setDrawAmount(0, false);
    siddhi.setMode('release');
    soundEngine.playBowRelease();
  }

  function setPose(pose) {
    if (pose === 'shoot') {
      triggerPracticeShot();
      return;
    }
    if (pose === 'aim') {
      siddhi.setMode('draw');
      siddhi.setDrawAmount(0.95, true);
      soundEngine.playBowDraw();
    } else if (pose === 'celebrate') {
      siddhi.setMode('celebrate');
      soundEngine.playVictoryFanfare();
      celebration.burst(siddhi.root.position.clone().add(new THREE.Vector3(0, 2.3, 0)), 45);
    } else {
      siddhi.setMode(pose);
      siddhi.setDrawAmount(0, false);
    }
  }

  function reset() {
    siddhi.root.position.set(0, 0, -5.2);
    siddhi.root.rotation.y = 0;
    siddhi.setBowVisible(true);
    siddhi.setMedalVisible(false);
    siddhi.setMode('idle');
    siddhi.setDrawAmount(0, false);
    practiceShotPhase = 0;
  }

  function onEnter() {
    // Auto-fire one smooth golden practice shot shortly after entering so the field feels alive!
    window.setTimeout(() => {
      if (group.visible && practiceShotPhase === 0) {
        triggerPracticeShot();
      }
    }, 1400);
  }

  function update(dt, elapsed, input = { moveX: 0, moveZ: 0 }) {
    // Wind flags & gentle drifting clouds
    windFlags.forEach((f) => f.update(elapsed, 0.9));
    clouds.forEach((c, idx) => {
      c.position.x += Math.sin(elapsed * 0.12 + idx) * dt * 0.12;
    });
    motes.rotation.y = elapsed * 0.03;
    butterflies.update(elapsed);

    // Practice shot auto-sequence (draw -> release!)
    if (practiceShotPhase === 1) {
      practiceShotTimer += dt;
      if (practiceShotTimer >= 0.72) {
        launchPracticeArrow();
        practiceShotPhase = 2;
        practiceShotTimer = 0;
      }
    } else if (practiceShotPhase === 2) {
      practiceShotTimer += dt;
      if (practiceShotTimer >= 0.75) {
        practiceShotPhase = 0;
      }
    }

    // Move Siddhi around the practice field when user uses WASD / joystick!
    const speed = 3.6;
    const moving = Math.hypot(input.moveX, input.moveZ) > 0.08 && practiceShotPhase === 0;
    if (moving) {
      siddhi.root.position.x += input.moveX * speed * dt;
      siddhi.root.position.z += input.moveZ * speed * dt;
      // Keep inside safe lawn area behind shooting line
      siddhi.root.position.x = THREE.MathUtils.clamp(siddhi.root.position.x, -9.5, 9.5);
      siddhi.root.position.z = THREE.MathUtils.clamp(siddhi.root.position.z, -10.5, 4.8);
      const targetAngle = Math.atan2(input.moveX, input.moveZ);
      let diff = targetAngle - siddhi.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      siddhi.root.rotation.y += diff * Math.min(1, dt * 11);
      if (siddhi.state.mode === 'draw' || siddhi.state.mode === 'aim') {
        siddhi.setMode('idle');
      }
    }

    // Update flying practice arrows
    for (let i = flyingArrows.length - 1; i >= 0; i--) {
      const fa = flyingArrows[i];
      fa.t += dt / fa.duration;
      const clampedT = Math.min(1, fa.t);
      const pos = new THREE.Vector3().lerpVectors(fa.start, fa.end, clampedT);
      pos.y += Math.sin(clampedT * Math.PI) * 0.42; // smooth parabolic arc
      const nextT = Math.min(1, clampedT + 0.04);
      const nextPos = new THREE.Vector3().lerpVectors(fa.start, fa.end, nextT);
      nextPos.y += Math.sin(nextT * Math.PI) * 0.42;

      fa.mesh.position.copy(pos);
      if (nextT > clampedT) fa.mesh.lookAt(nextPos);

      if (fa.t >= 1) {
        group.remove(fa.mesh);
        // Embed into center target!
        const stuck = createArrowMesh(0.88, 0x7c3aed);
        stuck.position.set(fa.spreadX / 1.15, fa.spreadY / 1.15, -0.78);
        centerTarget.stuckArrows.add(stuck);
        flyingArrows.splice(i, 1);

        practiceShotsTaken++;
        soundEngine.playTargetHit(10);
        supporter.cheer(2.8);
        celebration.burst(new THREE.Vector3(fa.spreadX, 1.65, 7.1), 24);
        callbacks.onPracticeHit?.(practiceShotsTaken);
      }
    }

    siddhi.update(dt, elapsed, moving);
    supporter.update(dt, elapsed);
    celebration.update(dt);
  }

  return {
    group,
    siddhi,
    atmosphere: {
      skyTop: new THREE.Color('#ff8952'),
      skyBottom: new THREE.Color('#ffe0a3'),
      fogColor: new THREE.Color('#f7b983'),
      sunColor: new THREE.Color('#ffd38c'),
      sunIntensity: 2.35,
      sunPos: new THREE.Vector3(4, 10, 20),
      ambientColor: new THREE.Color('#ffe3c2'),
      ambientIntensity: 0.95,
    },
    cameraPreset: {
      position: new THREE.Vector3(-4.2, 4.1, -11.4),
      target: new THREE.Vector3(0, 1.35, 0.2),
    },
    triggerPracticeShot,
    setPose,
    reset,
    onEnter,
    update,
  };
}
