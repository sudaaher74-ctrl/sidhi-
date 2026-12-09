import * as THREE from 'three';
import { createSiddhiArcher } from '../models/siddhiArcher.js';
import { createOlaElectricScooty } from '../models/olaScooty.js';
import {
  createButterflyFlock,
  createQuoteSignboard,
  createStylizedCloud,
  createStylizedTree,
  createWildflowerPatch,
} from '../models/props.js';
import { createSignboardTexture } from '../utils/textures.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * CHAPTER 2: Riding Home to Old Panvel on Her OLA Electric Scooty! 🛵🌿
 * Lush Sahyadri / Karnala-inspired Old Panvel nature corridor:
 *   - Curved tree-lined road winding past emerald hills, wildflowers, butterflies & glowing streetlamps
 *   - Green & white milestone sign: "OLD PANVEL • HOME 🌿"
 *   - Siddhi riding her glossy mint-teal Ola Electric S1 with her archery hard case strapped cleanly!
 *   - Golden evening sunset transitioning smoothly into serene purple-amber twilight as she pulls up
 *     right outside her warm lantern-lit Old Panvel home veranda!
 */
export function createScootyHomeChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter2_ScootyHomeOldPanvel';

  // Scenic winding nature road from practice ground -> Old Panvel Home!
  const roadCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-42, 0.08, 6),
    new THREE.Vector3(-24, 0.08, -2),
    new THREE.Vector3(-6, 0.08, -7),
    new THREE.Vector3(12, 0.08, 2),
    new THREE.Vector3(28, 0.08, 5),
    new THREE.Vector3(42, 0.08, 0),
  ]);

  // Lush rolling green Panvel valley terrain base
  const ground = new THREE.Mesh(
    new THREE.BoxGeometry(112, 2.0, 56),
    new THREE.MeshStandardMaterial({ color: 0x458e49, roughness: 0.9 })
  );
  ground.position.set(0, -1.02, 0);
  ground.receiveShadow = true;
  group.add(ground);

  // Smooth paved nature road ribbon following the spline
  const up = new THREE.Vector3(0, 1, 0);
  const roadSegs = 90;
  const roadPts = roadCurve.getPoints(roadSegs);
  const roadGeo = new THREE.BufferGeometry();
  const verts = [];
  const uvs = [];
  const indices = [];
  const halfW = 2.05;

  for (let i = 0; i <= roadSegs; i++) {
    const pt = roadPts[i];
    const tan = roadCurve.getTangentAt(i / roadSegs).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const l = pt.clone().addScaledVector(right, -halfW);
    const r = pt.clone().addScaledVector(right, halfW);
    verts.push(l.x, 0.04, l.z, r.x, 0.04, r.z);
    uvs.push(0, i / 8, 1, i / 8);
    if (i < roadSegs) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  roadGeo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  roadGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  roadGeo.setIndex(indices);
  roadGeo.computeVertexNormals();

  const roadMesh = new THREE.Mesh(
    roadGeo,
    new THREE.MeshStandardMaterial({ color: 0x3b4252, roughness: 0.85 })
  );
  roadMesh.receiveShadow = true;
  group.add(roadMesh);

  // Dashed golden-white center road stripes
  const dashMat = new THREE.MeshBasicMaterial({ color: 0xfef3c7 });
  const dashGeo = new THREE.BoxGeometry(0.14, 0.02, 1.05);
  for (let i = 2; i < 42; i++) {
    const u = i / 44;
    const pt = roadCurve.getPointAt(u);
    const tan = roadCurve.getTangentAt(u);
    const dash = new THREE.Mesh(dashGeo, dashMat);
    dash.position.set(pt.x, 0.055, pt.z);
    dash.lookAt(pt.x + tan.x, 0.055, pt.z + tan.z);
    group.add(dash);
  }

  // Lush Sahyadri / Karnala-inspired green Old Panvel background hills!
  const hillSpecs = [
    [-34, -19, 13, 8.5, 0x2a6f44],
    [-12, -22, 16, 11.2, 0x225f3b],
    [12, -20, 14, 9.6, 0x2f7d4b],
    [34, -18, 13, 8.8, 0x1f5937],
    [-22, 19, 11, 6.4, 0x2d7746],
    [6, 20, 12, 7.2, 0x25683e],
    [28, 18, 10, 5.8, 0x2f7d4b],
  ];
  hillSpecs.forEach(([x, z, r, h, col]) => {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, 9),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.9 })
    );
    hill.position.set(x, h * 0.5 - 0.5, z);
    group.add(hill);
  });

  // Shimmering tranquil Panvel nature pond along the roadside
  const pond = new THREE.Mesh(
    new THREE.CircleGeometry(6.2, 28),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.18,
      metalness: 0.35,
    })
  );
  pond.rotation.x = -Math.PI / 2;
  pond.scale.set(1.4, 0.85, 1);
  pond.position.set(-12, 0.02, 7.8);
  group.add(pond);

  // Roadside trees, palms, warm glowing streetlamps & lush wildflower patches!
  const lampLights = [];
  const treeTypes = ['round', 'palm', 'pine'];
  for (let i = 0; i < 16; i++) {
    const u = 0.05 + (i / 15) * 0.84;
    const pt = roadCurve.getPointAt(u);
    const tan = roadCurve.getTangentAt(u).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const side = i % 2 === 0 ? 1 : -1;

    const tree = createStylizedTree(treeTypes[i % 3], 0.95 + (i % 3) * 0.18);
    tree.position.copy(pt).addScaledVector(right, side * (4.6 + (i % 3) * 1.4));
    tree.position.y = 0;
    group.add(tree);

    if (i % 3 === 0) {
      const flowers = createWildflowerPatch(14, 2.8);
      flowers.position.copy(pt).addScaledVector(right, -side * 3.8);
      group.add(flowers);
    }

    // Warm evening nature streetlamps along the road
    if (i % 2 === 1) {
      const lampPost = new THREE.Group();
      lampPost.position.copy(pt).addScaledVector(right, -side * 2.8);
      lampPost.position.y = 0;
      const pole = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.08, 3.6, 8),
        new THREE.MeshStandardMaterial({ color: 0x263244, roughness: 0.5 })
      );
      pole.position.y = 1.8;
      lampPost.add(pole);
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 12),
        new THREE.MeshStandardMaterial({
          color: 0xfff3c4,
          emissive: 0xffb703,
          emissiveIntensity: 2.0,
        })
      );
      bulb.position.set(0, 3.65, 0);
      lampPost.add(bulb);
      group.add(lampPost);
      lampLights.push(bulb);
    }
  }

  // Iconic Green Old Panvel Road Signboard + Quote Signboard!
  const panvelSign = createQuoteSignboard(
    'OLD PANVEL • 1 KM',
    'HOME SWEET HOME 🌿',
    0.92,
    '#4ade80'
  );
  const signPt = roadCurve.getPointAt(0.45);
  panvelSign.position.set(signPt.x, 0, signPt.z - 5.2);
  panvelSign.rotation.y = 0.2;
  group.add(panvelSign);

  const quoteSign = createQuoteSignboard(
    'EVENING RIDE',
    'QUIET ROADS. BIG DREAMS.',
    0.88,
    '#fbbf24'
  );
  const qPt = roadCurve.getPointAt(0.75);
  quoteSign.position.set(qPt.x, 0, qPt.z + 5.6);
  quoteSign.rotation.y = Math.PI - 0.2;
  group.add(quoteSign);

  // Cozy Welcoming Old Panvel Home Exterior waiting at the end of the road!
  const house = new THREE.Group();
  house.position.set(47.5, 0, -2.5);
  house.rotation.y = -0.3;

  const houseWall = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 4.2, 6.2),
    new THREE.MeshStandardMaterial({ color: 0xfff3e0, roughness: 0.82 })
  );
  houseWall.position.y = 2.1;
  houseWall.castShadow = true;
  house.add(houseWall);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(5.6, 2.5, 4),
    new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.72 })
  );
  roof.position.y = 5.45;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  house.add(roof);

  // Warm glowing home windows + welcoming front door
  const warmWinMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffb84d,
    emissiveIntensity: 1.5,
  });
  [-2.1, 2.1].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.2), warmWinMat);
    win.position.set(wx, 2.2, 3.12);
    house.add(win);
  });
  const door = new THREE.Mesh(
    new THREE.BoxGeometry(1.25, 2.2, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x7c4a27, roughness: 0.7 })
  );
  door.position.set(0, 1.1, 3.1);
  house.add(door);

  // "OLD PANVEL" cute home nameplate
  const nameTex = createSignboardTexture('SIDDHI’S HOME', 'OLD PANVEL 🌿', '#facc15', '#14532d');
  const namePlate = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 0.95),
    new THREE.MeshBasicMaterial({ map: nameTex })
  );
  namePlate.position.set(0, 3.45, 3.14);
  house.add(namePlate);

  const porchLight = new THREE.PointLight(0xffb86b, 4.5, 14);
  porchLight.position.set(0, 2.8, 4.4);
  house.add(porchLight);

  group.add(house);

  // Butterflies, clouds & warm twilight fireflies
  const butterflies = createButterflyFlock(9, 28);
  group.add(butterflies.group);

  const clouds = [
    createStylizedCloud(1.6, 0xffd7ba),
    createStylizedCloud(1.3, 0xffe4c4),
    createStylizedCloud(1.5, 0xfecdd3),
  ];
  clouds[0].position.set(-22, 13, -12);
  clouds[1].position.set(8, 14, -14);
  clouds[2].position.set(34, 12.5, -10);
  clouds.forEach((c) => group.add(c));

  const ffCount = 95;
  const ffPos = new Float32Array(ffCount * 3);
  for (let i = 0; i < ffCount; i++) {
    ffPos[i * 3] = (Math.random() - 0.5) * 90;
    ffPos[i * 3 + 1] = 0.7 + Math.random() * 4.5;
    ffPos[i * 3 + 2] = (Math.random() - 0.5) * 28;
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const fireflies = new THREE.Points(
    ffGeo,
    new THREE.PointsMaterial({ color: 0xfde047, size: 0.22, transparent: true, opacity: 0.78 })
  );
  group.add(fireflies);

  // --- SIDDHI RIDING HER OLA ELECTRIC SCOOTY! ---
  const scooty = createOlaElectricScooty(0x16a39a);
  group.add(scooty.group);

  const siddhi = createSiddhiArcher();
  siddhi.setBowVisible(false);
  siddhi.setMode('ride');
  scooty.riderSeatMount.add(siddhi.root);

  // Ride progress & atmosphere interpolation (golden sunset -> twilight dusk!)
  const liveAtmo = {
    skyTop: new THREE.Color('#f97349'),
    skyBottom: new THREE.Color('#ffd8a8'),
    fogColor: new THREE.Color('#ebb18d'),
    sunColor: new THREE.Color('#ffcb85'),
    sunIntensity: 2.0,
    sunPos: new THREE.Vector3(-18, 12, -20),
    ambientColor: new THREE.Color('#ffe0c2'),
    ambientIntensity: 0.92,
  };

  const duskTop = new THREE.Color('#272356');
  const duskBottom = new THREE.Color('#b86b77');
  const duskFog = new THREE.Color('#5c476b');
  const sunsetTop = new THREE.Color('#f97349');
  const sunsetBottom = new THREE.Color('#ffd8a8');
  const sunsetFog = new THREE.Color('#ebb18d');

  let progress = 0.03;
  let playing = true;
  let arrivedNotified = false;

  function placeScooty(t, elapsed) {
    const u = THREE.MathUtils.clamp(t, 0.01, 0.97);
    const pt = roadCurve.getPointAt(u);
    const tan = roadCurve.getTangentAt(u);
    scooty.group.position.set(pt.x, pt.y + Math.sin(elapsed * 16) * 0.014, pt.z);
    scooty.group.lookAt(pt.x + tan.x, pt.y, pt.z + tan.z);

    // Subtle stylish lean into curves
    const nextTan = roadCurve.getTangentAt(Math.min(0.99, u + 0.03));
    const crossY = tan.x * nextTan.z - tan.z * nextTan.x;
    scooty.group.rotation.z = THREE.MathUtils.clamp(crossY * 1.8, -0.18, 0.18);
    return { pt, tan };
  }

  function updateAtmosphere(t) {
    liveAtmo.skyTop.lerpColors(sunsetTop, duskTop, t);
    liveAtmo.skyBottom.lerpColors(sunsetBottom, duskBottom, t);
    liveAtmo.fogColor.lerpColors(sunsetFog, duskFog, t);
    liveAtmo.sunIntensity = THREE.MathUtils.lerp(2.05, 1.15, t);
    liveAtmo.ambientIntensity = THREE.MathUtils.lerp(0.95, 0.72, t);
    scooty.setNightGlow(t);
  }

  function getFollowCameraPreset() {
    const u = THREE.MathUtils.clamp(progress, 0.01, 0.97);
    const pt = roadCurve.getPointAt(u);
    return {
      position: new THREE.Vector3(pt.x - 6.8, 4.4, pt.z + 9.2),
      target: new THREE.Vector3(pt.x + 2.2, 1.35, pt.z),
    };
  }

  function setProgress(newT) {
    progress = THREE.MathUtils.clamp(newT, 0.02, 0.97);
    updateAtmosphere(progress);
    callbacks.onProgress?.(progress);
  }

  function togglePlay() {
    playing = !playing;
    return playing;
  }

  function skipToHome() {
    progress = 0.97;
    playing = false;
    updateAtmosphere(progress);
    callbacks.onArrivedHome?.();
  }

  function onEnter() {
    progress = 0.03;
    playing = true;
    arrivedNotified = false;
    updateAtmosphere(progress);
    soundEngine.playScootyChime();
  }

  function update(dt, elapsed) {
    if (playing) {
      // Smooth ~10-second scenic Ola Electric ride home to Old Panvel!
      progress = Math.min(0.97, progress + dt * 0.094);
      scooty.spinWheels(dt * 15);
      callbacks.onProgress?.(progress);
      if (progress >= 0.965 && !arrivedNotified) {
        arrivedNotified = true;
        playing = false;
        soundEngine.playScootyChime();
        callbacks.onArrivedHome?.();
      }
    }

    updateAtmosphere(progress);
    placeScooty(progress, elapsed);
    siddhi.update(dt, elapsed, false);
    butterflies.update(elapsed);
    fireflies.position.y = Math.sin(elapsed * 1.4) * 0.3;
  }

  placeScooty(progress, 0);
  updateAtmosphere(progress);

  return {
    group,
    atmosphere: liveAtmo,
    get cameraPreset() {
      return getFollowCameraPreset();
    },
    get progress() {
      return progress;
    },
    get playing() {
      return playing;
    },
    setProgress,
    togglePlay,
    skipToHome,
    onEnter,
    update,
  };
}
