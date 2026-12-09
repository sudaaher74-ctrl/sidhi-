import * as THREE from 'three';
import {
  createArcheryTargetTexture,
  createGrassTexture,
  createSignboardTexture,
} from '../utils/textures.js';
import { createArrowMesh, createOlympicRecurveBow } from './siddhiArcher.js';

/**
 * Pixar-style miniature diorama floating pedestal base
 */
export function createDioramaIsland(radius = 12, grassColor = '#5aa84d', rimColor = 0x8b5a34) {
  const island = new THREE.Group();

  const grassTex = createGrassTexture(grassColor);
  const top = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.98, 0.55, 48),
    new THREE.MeshStandardMaterial({
      map: grassTex,
      roughness: 0.88,
      metalness: 0.02,
    })
  );
  top.position.y = -0.275;
  top.receiveShadow = true;
  island.add(top);

  // Sculpted warm clay/wood diorama rim underneath
  const earth = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.99, radius * 0.8, 1.4, 48),
    new THREE.MeshStandardMaterial({
      color: rimColor,
      roughness: 0.85,
    })
  );
  earth.position.y = -1.2;
  earth.receiveShadow = true;
  island.add(earth);

  // Subtle decorative golden ring trim around diorama edge
  const trim = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 1.002, 0.09, 10, 64),
    new THREE.MeshStandardMaterial({
      color: 0xe6b85c,
      roughness: 0.4,
      metalness: 0.4,
    })
  );
  trim.rotation.x = Math.PI / 2;
  trim.position.y = -0.54;
  island.add(trim);

  return island;
}

/**
 * Authentic World Archery Target Boss on Wooden Tripod Stand.
 * Target face faces -Z by default (facing Siddhi when placed at +Z).
 */
export function createArcheryTargetStand(scale = 1) {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x9c6639, roughness: 0.82 });
  const strawMat = new THREE.MeshStandardMaterial({ color: 0xe6c77d, roughness: 0.92 });

  // Tripod legs
  const legSpecs = [
    { x: -0.52, z: -0.18, rz: -0.24, rx: 0.14 },
    { x: 0.52, z: -0.18, rz: 0.24, rx: 0.14 },
    { x: 0, z: 0.55, rz: 0, rx: -0.34 },
  ];
  legSpecs.forEach((l) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.05, 0.09), woodMat);
    leg.position.set(l.x, 0.96, l.z);
    leg.rotation.set(l.rx, 0, l.rz);
    leg.castShadow = true;
    group.add(leg);
  });

  // Straw / foam target boss
  const boss = new THREE.Mesh(
    new THREE.CylinderGeometry(0.74, 0.74, 0.28, 32),
    strawMat
  );
  boss.rotation.x = Math.PI / 2;
  boss.position.set(0, 1.38, 0.02);
  boss.castShadow = true;
  boss.receiveShadow = true;
  group.add(boss);

  // Target face plane facing -Z (toward archer)
  const faceTex = createArcheryTargetTexture();
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(1.36, 1.36),
    new THREE.MeshStandardMaterial({
      map: faceTex,
      roughness: 0.72,
    })
  );
  face.rotation.y = Math.PI;
  face.position.set(0, 1.38, -0.125);
  face.receiveShadow = true;
  group.add(face);

  // Container for arrows that stick into the target
  const stuckArrows = new THREE.Group();
  stuckArrows.position.set(0, 1.38, -0.125);
  group.add(stuckArrows);

  group.scale.setScalar(scale);

  return {
    group,
    faceCenterLocal: new THREE.Vector3(0, 1.38 * scale, -0.125 * scale),
    targetRadius: 0.62 * scale,
    stuckArrows,
  };
}

/**
 * Stylized Pixar Trees: 'round' (banyan/park), 'pine' (hill/Assam), 'palm' (Mumbai coast)
 */
export function createStylizedTree(type = 'round', scale = 1) {
  const tree = new THREE.Group();
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x7c4f2b, roughness: 0.88 });

  if (type === 'palm') {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.25, 1.4, 0.1),
      new THREE.Vector3(0.55, 2.9, 0.15),
      new THREE.Vector3(0.72, 4.1, 0.1),
    ]);
    const trunk = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 12, 0.14, 8, false),
      trunkMat
    );
    trunk.castShadow = true;
    tree.add(trunk);

    const frondMat = new THREE.MeshStandardMaterial({ color: 0x4ca64c, roughness: 0.7 });
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const frondPivot = new THREE.Group();
      frondPivot.position.set(0.72, 4.05, 0.1);
      frondPivot.rotation.y = a;

      const frond = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.85, 6), frondMat);
      frond.scale.set(1, 1, 0.25);
      frond.rotation.z = -1.18;
      frond.position.set(0.85, -0.15, 0);
      frond.castShadow = true;
      frondPivot.add(frond);
      tree.add(frondPivot);
    }
  } else if (type === 'pine') {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.2, 8), trunkMat);
    trunk.position.y = 0.6;
    trunk.castShadow = true;
    tree.add(trunk);

    const foliageColors = [0x1f6e43, 0x288450, 0x359a5d];
    foliageColors.forEach((col, i) => {
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.15 - i * 0.24, 1.45 - i * 0.15, 8),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.78 })
      );
      cone.position.y = 1.45 + i * 0.85;
      cone.castShadow = true;
      tree.add(cone);
    });
  } else {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 1.7, 10), trunkMat);
    trunk.position.y = 0.85;
    trunk.castShadow = true;
    tree.add(trunk);

    const leafColors = [0x4c9a42, 0x62b24e, 0x3f8838];
    const puffs = [
      [0, 2.25, 0, 1.05],
      [0.62, 1.92, 0.35, 0.72],
      [-0.6, 1.98, -0.22, 0.76],
      [0.12, 2.7, -0.18, 0.68],
    ];
    puffs.forEach(([x, y, z, r], i) => {
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(r, 1),
        new THREE.MeshStandardMaterial({
          color: leafColors[i % leafColors.length],
          roughness: 0.78,
        })
      );
      puff.position.set(x, y, z);
      puff.castShadow = true;
      tree.add(puff);
    });
  }

  tree.scale.setScalar(scale);
  return tree;
}

/**
 * Fluffy stylized Pixar cloud cluster
 */
export function createStylizedCloud(scale = 1, tint = 0xffffff) {
  const cloud = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: tint,
    roughness: 0.92,
    metalness: 0,
  });
  const spheres = [
    [0, 0, 0, 1.1],
    [-0.95, -0.15, 0.1, 0.78],
    [0.95, -0.1, -0.08, 0.84],
    [0.35, 0.38, 0.15, 0.72],
    [-0.4, 0.25, -0.15, 0.68],
  ];
  spheres.forEach(([x, y, z, r]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 14), mat);
    m.position.set(x, y, z);
    cloud.add(m);
  });
  cloud.scale.setScalar(scale);
  return cloud;
}

/**
 * Animated Archery Range Wind Flag
 */
export function createWindFlag(color = 0xf59e0b) {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.035, 2.8, 8),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.5, roughness: 0.35 })
  );
  pole.position.y = 1.4;
  pole.castShadow = true;
  group.add(pole);

  const flagGeo = new THREE.PlaneGeometry(0.9, 0.36, 8, 2);
  flagGeo.translate(0.45, 0, 0);
  const flag = new THREE.Mesh(
    flagGeo,
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.6,
      side: THREE.DoubleSide,
    })
  );
  flag.position.set(0, 2.55, 0);
  group.add(flag);

  const basePos = flagGeo.attributes.position.array.slice();
  function update(elapsed, windStrength = 1) {
    const pos = flagGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = basePos[i * 3];
      const wave = Math.sin(elapsed * 5.2 - x * 5.5) * 0.11 * x * windStrength;
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;
  }

  return { group, update };
}

/**
 * Floating 3D Quote Signboard on stylized posts (used along the train route & arena)
 */
export function createQuoteSignboard(title, quote, scale = 1, accent = '#f5be41') {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.85 });

  [-1.4, 1.4].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 3.0, 8), woodMat);
    post.position.set(x, 1.5, 0);
    post.castShadow = true;
    group.add(post);
  });

  const tex = createSignboardTexture(title, quote, accent);
  const board = new THREE.Mesh(
    new THREE.BoxGeometry(4.4, 1.85, 0.18),
    [
      woodMat,
      woodMat,
      woodMat,
      woodMat,
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38 }),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.38 }),
    ]
  );
  board.position.y = 2.85;
  board.castShadow = true;
  group.add(board);

  group.scale.setScalar(scale);
  return group;
}

/**
 * Interactive Hard-Shell Archery Equipment Case + 3 packable gear items!
 * Used in Chapter 2 ("Pack Equipment & Head Home").
 */
export function createArcheryKitCase() {
  const group = new THREE.Group();

  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x162952,
    roughness: 0.36,
    metalness: 0.35,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.28,
    metalness: 0.78,
  });
  const foamMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    roughness: 0.95,
  });

  // Lower case base
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.22, 0.82), shellMat);
  base.position.y = 0.11;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  // Protective dark foam insert inside
  const foam = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.06, 0.72), foamMat);
  foam.position.y = 0.21;
  group.add(foam);

  // Gold latches on front
  [-0.5, 0.5].forEach((x) => {
    const latch = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.05), trimMat);
    latch.position.set(x, 0.19, 0.42);
    group.add(latch);
  });

  // Carry handle
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 8, 16, Math.PI), trimMat);
  handle.position.set(0, 0.13, 0.42);
  handle.rotation.x = Math.PI / 2;
  group.add(handle);

  // Hinged top lid (pivots at back z = -0.41)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.22, -0.41);
  group.add(lidPivot);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.16, 0.82), shellMat);
  lid.position.set(0, 0.08, 0.41);
  lid.castShadow = true;
  lidPivot.add(lid);

  const lidStripe = new THREE.Mesh(new THREE.BoxGeometry(1.77, 0.035, 0.84), trimMat);
  lidStripe.position.set(0, 0.015, 0.41);
  lidPivot.add(lidStripe);

  // Lid open by default (-1.65 rad)
  lidPivot.rotation.x = -1.65;

  // 3 Packable gear items (initially resting outside next to case, then fly inside!)
  const bowPack = createOlympicRecurveBow().group;
  bowPack.scale.setScalar(0.68);
  bowPack.rotation.set(0, 0, Math.PI / 2);

  const quiverPack = new THREE.Group();
  const qBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.065, 0.62, 14),
    new THREE.MeshStandardMaterial({ color: 0x102046, roughness: 0.45 })
  );
  qBody.rotation.z = Math.PI / 2;
  quiverPack.add(qBody);
  for (let i = 0; i < 4; i++) {
    const a = createArrowMesh(0.66, i % 2 === 0 ? 0x7c3aed : 0xa855f7);
    a.rotation.y = Math.PI / 2;
    a.position.set(-0.22, (i - 1.5) * 0.022, (i % 2 - 0.5) * 0.035);
    quiverPack.add(a);
  }

  const guardPack = new THREE.Group();
  const guardMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.085, 0.075, 0.28, 14),
    new THREE.MeshStandardMaterial({ color: 0x141720, roughness: 0.45 })
  );
  guardMesh.rotation.z = Math.PI / 2;
  guardPack.add(guardMesh);
  const tabMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.04, 0.12),
    trimMat
  );
  tabMesh.position.set(0.24, -0.02, 0.05);
  guardPack.add(tabMesh);

  return {
    group,
    lidPivot,
    items: [
      {
        id: 'bow',
        label: 'White Compound Bow',
        mesh: bowPack,
        startPos: new THREE.Vector3(-1.45, 0.42, 0.65),
        packedPos: new THREE.Vector3(0.0, 0.28, -0.14),
        packedRot: new THREE.Euler(Math.PI / 2, 0, Math.PI / 2),
      },
      {
        id: 'quiver',
        label: 'Quiver & Purple Arrows',
        mesh: quiverPack,
        startPos: new THREE.Vector3(1.55, 0.34, 0.68),
        packedPos: new THREE.Vector3(-0.08, 0.28, 0.16),
        packedRot: new THREE.Euler(0, 0, 0),
      },
      {
        id: 'guard',
        label: 'Arm Sleeves & Release',
        mesh: guardPack,
        startPos: new THREE.Vector3(0.05, 0.32, 1.15),
        packedPos: new THREE.Vector3(0.55, 0.28, 0.16),
        packedRot: new THREE.Euler(0, 0.2, 0),
      },
    ],
  };
}

/**
 * 3D Golden Confetti & Fireworks Burst System for Victory Celebrations!
 */
export function createCelebrationSystem() {
  const group = new THREE.Group();
  const particles = [];
  const palette = [0xfacc15, 0xf97316, 0x38bdf8, 0xf43f5e, 0x34d399, 0xffffff];
  const geo = new THREE.BoxGeometry(0.14, 0.14, 0.03);

  function burst(origin = new THREE.Vector3(0, 3, 0), count = 90) {
    for (let i = 0; i < count; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: palette[i % palette.length],
        emissive: palette[i % palette.length],
        emissiveIntensity: 0.45,
        roughness: 0.3,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(origin);

      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI * 0.72;
      const speed = 3.2 + Math.random() * 6.5;
      const vel = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta) * speed,
        Math.cos(phi) * speed + 2.4,
        Math.sin(phi) * Math.sin(theta) * speed
      );

      group.add(mesh);
      particles.push({
        mesh,
        vel,
        spin: new THREE.Vector3(
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 10
        ),
        life: 2.2 + Math.random() * 1.4,
        maxLife: 3.4,
      });
    }
  }

  function update(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        group.remove(p.mesh);
        p.mesh.material.dispose();
        particles.splice(i, 1);
        continue;
      }
      p.vel.y -= 7.2 * dt;
      p.vel.multiplyScalar(1 - 0.5 * dt);
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += p.spin.x * dt;
      p.mesh.rotation.y += p.spin.y * dt;
      p.mesh.rotation.z += p.spin.z * dt;
      const s = THREE.MathUtils.clamp(p.life / 0.6, 0, 1);
      p.mesh.scale.setScalar(s);
    }
  }

  return { group, burst, update };
}

/**
 * Lush Stylized Nature Wildflower & Grass Cluster for Panvel, Practice, Home & Assam
 */
export function createWildflowerPatch(count = 16, spread = 4.5) {
  const group = new THREE.Group();
  const petalColors = [0xfacc15, 0xfb7185, 0xc084fc, 0xffffff, 0xf97316, 0x38bdf8];
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x2e8b47, roughness: 0.85 });

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * spread;
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;

    const flower = new THREE.Group();
    flower.position.set(x, 0, z);

    const h = 0.22 + Math.random() * 0.24;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, h, 5), stemMat);
    stem.position.y = h * 0.5;
    flower.add(stem);

    const col = petalColors[i % petalColors.length];
    const bloom = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.075 + Math.random() * 0.04, 0),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.55 })
    );
    bloom.position.y = h + 0.04;
    flower.add(bloom);

    group.add(flower);
  }
  return group;
}

/**
 * Animated Fluttering Butterflies for Magical Nature Ambience!
 */
export function createButterflyFlock(count = 7, bounds = 7) {
  const group = new THREE.Group();
  const palette = [0xfde047, 0x67e8f9, 0xf9a8d4, 0xfdba74, 0xc4b5fd];
  const wingGeo = new THREE.PlaneGeometry(0.16, 0.12);
  wingGeo.translate(0.08, 0, 0);

  const butterflies = [];
  for (let i = 0; i < count; i++) {
    const bf = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color: palette[i % palette.length],
      side: THREE.DoubleSide,
    });
    const leftWing = new THREE.Mesh(wingGeo, mat);
    const rightWing = new THREE.Mesh(wingGeo, mat);
    rightWing.rotation.y = Math.PI;
    bf.add(leftWing, rightWing);
    group.add(bf);

    butterflies.push({
      bf,
      leftWing,
      rightWing,
      centerX: (Math.random() - 0.5) * bounds,
      centerY: 1.1 + Math.random() * 2.1,
      centerZ: (Math.random() - 0.5) * bounds,
      radius: 1.1 + Math.random() * 1.8,
      speed: 0.65 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });
  }

  function update(elapsed) {
    butterflies.forEach((b) => {
      const a = elapsed * b.speed + b.phase;
      const nx = b.centerX + Math.cos(a) * b.radius;
      const nz = b.centerZ + Math.sin(a * 1.3) * b.radius;
      const ny = b.centerY + Math.sin(elapsed * 2.4 + b.phase) * 0.35;
      b.bf.position.set(nx, ny, nz);
      b.bf.rotation.y = -a;
      const flap = Math.sin(elapsed * 15 + b.phase) * 0.85;
      b.leftWing.rotation.y = flap;
      b.rightWing.rotation.y = Math.PI - flap;
    });
  }

  return { group, update };
}

/**
 * Floating 3D Thought Cloud Sprite (clean unified fluffy cloud, zero clipped edges!)
 * Supports 'doubt' (soft dreamy twilight cloud) OR 'champion' (radiant golden cloud).
 */
export function createThoughtCloud3D(text, style = 'doubt', scale = 0.82) {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 340;
  const ctx = canvas.getContext('2d');

  const isChampion = style === 'champion';

  const drawCloudSilhouette = () => {
    ctx.beginPath();
    ctx.arc(170, 148, 72, 0, Math.PI * 2);
    ctx.arc(275, 110, 82, 0, Math.PI * 2);
    ctx.arc(415, 108, 86, 0, Math.PI * 2);
    ctx.arc(542, 146, 72, 0, Math.PI * 2);
    ctx.arc(492, 194, 62, 0, Math.PI * 2);
    ctx.arc(360, 200, 68, 0, Math.PI * 2);
    ctx.arc(228, 194, 62, 0, Math.PI * 2);
    ctx.closePath();
  };

  // Soft glowing outer halo border (drawn behind unified interior fill so no seams cut across puffs!)
  ctx.save();
  ctx.shadowColor = isChampion ? 'rgba(250, 204, 21, 0.55)' : 'rgba(129, 140, 248, 0.45)';
  ctx.shadowBlur = 24;
  ctx.fillStyle = isChampion ? '#f59e0b' : '#818cf8';
  drawCloudSilhouette();
  ctx.fill();
  ctx.restore();

  // Slightly inset unified inner cloud fill (clean dreamy cartoon cloud!)
  ctx.save();
  ctx.translate(360, 152);
  ctx.scale(0.965, 0.94);
  ctx.translate(-360, -152);
  const grad = ctx.createLinearGradient(0, 35, 0, 260);
  if (isChampion) {
    grad.addColorStop(0, '#fffef2');
    grad.addColorStop(1, '#fef08a');
  } else {
    grad.addColorStop(0, 'rgba(30, 44, 92, 0.95)');
    grad.addColorStop(1, 'rgba(16, 25, 58, 0.95)');
  }
  ctx.fillStyle = grad;
  drawCloudSilhouette();
  ctx.fill();
  ctx.restore();

  // Cute trailing thought bubbles underneath
  ctx.save();
  ctx.fillStyle = isChampion ? '#fef08a' : 'rgba(36, 52, 105, 0.92)';
  ctx.strokeStyle = isChampion ? '#f59e0b' : '#818cf8';
  ctx.lineWidth = 4;
  [
    [325, 282, 15],
    [296, 314, 9],
  ].forEach(([tx, ty, tr]) => {
    ctx.beginPath();
    ctx.arc(tx, ty, tr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();

  // Crisp wrapped text centered cleanly inside the cloud
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isChampion ? '#0f1e42' : '#eef2ff';
  ctx.font = isChampion
    ? '900 38px "Outfit", system-ui, sans-serif'
    : 'italic 700 30px "Georgia", serif';

  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 430 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  const lh = isChampion ? 44 : 38;
  const startY = 154 - ((lines.length - 1) * lh) / 2;
  lines.forEach((l, i) => ctx.fillText(l, 360, startY + i * lh));

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: true,
    })
  );
  sprite.scale.set(scale * 2.12, scale, 1);
  return sprite;
}

/**
 * Openable Stylized Pixar Travel Suitcase with Folded Jerseys & Clothes!
 */
export function createTravelSuitcase() {
  const group = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    roughness: 0.34,
    metalness: 0.25,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.3,
    metalness: 0.72,
  });
  const linerMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.9 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.78), shellMat);
  base.position.y = 0.12;
  base.castShadow = true;
  group.add(base);

  const liner = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.05, 0.68), linerMat);
  liner.position.y = 0.23;
  group.add(liner);

  // Pull handle on side
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 16, Math.PI), trimMat);
  handle.position.set(0, 0.14, 0.4);
  handle.rotation.x = Math.PI / 2;
  group.add(handle);

  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.24, -0.39);
  group.add(lidPivot);

  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.78), shellMat);
  lid.position.set(0, 0.07, 0.39);
  lid.castShadow = true;
  lidPivot.add(lid);

  const lidBelt = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.8), trimMat);
  lidBelt.position.set(0, 0.02, 0.39);
  lidPivot.add(lidBelt);

  lidPivot.rotation.x = -1.65;

  // Stack of neatly folded tournament jerseys & clothes (packable item!)
  const clothesStack = new THREE.Group();
  const clothColors = [0x141720, 0xe11d2f, 0xf8fafc, 0x1d4ed8];
  clothColors.forEach((col, i) => {
    const folded = new THREE.Mesh(
      new THREE.BoxGeometry(0.56 - i * 0.02, 0.065, 0.44 - i * 0.01),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.85 })
    );
    folded.position.y = i * 0.068;
    folded.rotation.y = (i % 2 === 0 ? 1 : -1) * 0.05;
    folded.castShadow = true;
    clothesStack.add(folded);
  });

  return { group, lidPivot, clothesStack };
}
