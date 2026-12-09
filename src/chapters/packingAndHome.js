import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';
import { createSiddhiArcher } from '../models/siddhiArcher.js';
import {
  createArcheryKitCase,
  createCelebrationSystem,
  createDioramaIsland,
  createStylizedTree,
} from '../models/props.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * Helper to create a 3D framed keepsake photo using Siddhi's real uploaded photos!
 */
function createPhotoFrame(photoUrl, width = 1.05, height = 1.25, caption = '') {
  const frameGroup = new THREE.Group();

  // Warm wooden polaroid frame
  const outer = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.14, height + 0.22, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xfff8eb, roughness: 0.6 })
  );
  outer.castShadow = true;
  frameGroup.add(outer);

  const border = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.2, height + 0.28, 0.045),
    new THREE.MeshStandardMaterial({ color: 0x8b5a34, roughness: 0.72 })
  );
  border.position.z = -0.015;
  frameGroup.add(border);

  // Load real photo texture cleanly
  const loader = new THREE.TextureLoader();
  const photoTex = loader.load(photoUrl);
  photoTex.colorSpace = THREE.SRGBColorSpace;

  const photoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height * 0.86),
    new THREE.MeshStandardMaterial({
      map: photoTex,
      roughness: 0.45,
      metalness: 0.02,
    })
  );
  photoPlane.position.set(0, 0.06, 0.032);
  frameGroup.add(photoPlane);

  // Tiny caption strip below photo
  if (caption) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 48;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff8eb';
    ctx.fillRect(0, 0, 256, 48);
    ctx.fillStyle = '#1e293b';
    ctx.font = '700 20px "Outfit", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(caption, 128, 31);
    const capTex = new THREE.CanvasTexture(c);
    capTex.colorSpace = THREE.SRGBColorSpace;
    const capMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, 0.18),
      new THREE.MeshBasicMaterial({ map: capTex })
    );
    capMesh.position.set(0, -height * 0.44, 0.033);
    frameGroup.add(capMesh);
  }

  return frameGroup;
}

/**
 * Helper to create a glowing digital bedside clock canvas texture (11:15 PM -> 05:00 AM)
 */
export function createClockScreenTexture(timeStr = '11:15 PM', sub = 'ALARM • 05:00 AM') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#090e1c';
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = '#fbbf24';
  ctx.font = '900 44px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(timeStr, 128, 66);
  ctx.fillStyle = '#93c5fd';
  ctx.font = '700 18px "Outfit", system-ui, sans-serif';
  ctx.fillText(sub, 128, 104);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * CHAPTER 2: Pack Equipment on the Twilight Field & Head Home to Her Cozy Room!
 * - Phase 0 ('pack'): Tap 3 glowing 3D gear pieces (Bow, Quiver, Arm Sleeves) to pack the hard case
 * - Phase 1 ('home'): Lid snaps shut! Camera glides along a starry lantern path to her cozy bedroom
 *   featuring her packed bow case, hanging State Gold Medal, and 3D framed real photos!
 */
export function createPackingAndHomeChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter2_PackingAndHome';

  // --- ZONE A: TWILIGHT PACKING BENCH (centered around x = -8, z = 0) ---
  const fieldGroup = new THREE.Group();
  fieldGroup.position.set(-8, 0, 0);
  group.add(fieldGroup);

  const packIsland = createDioramaIsland(7.4, '#3d7042', 0x5c3c28);
  fieldGroup.add(packIsland);

  // Wooden packing table
  const tableMat = new THREE.MeshStandardMaterial({ color: 0x7c4a27, roughness: 0.8 });
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 1.9), tableMat);
  tableTop.position.set(0, 0.96, 0.4);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  fieldGroup.add(tableTop);
  [
    [-1.9, -0.7],
    [1.9, -0.7],
    [-1.9, 0.7],
    [1.9, 0.7],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.96, 0.16), tableMat);
    leg.position.set(lx, 0.48, 0.4 + lz);
    fieldGroup.add(leg);
  });

  // Warm dusk field lantern on table corner
  const lanternPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.07, 2.9, 8),
    new THREE.MeshStandardMaterial({ color: 0x263244, metalness: 0.5, roughness: 0.4 })
  );
  lanternPole.position.set(-2.9, 1.45, -0.6);
  fieldGroup.add(lanternPole);
  const lanternBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 14, 14),
    new THREE.MeshStandardMaterial({
      color: 0xfff3c4,
      emissive: 0xffb703,
      emissiveIntensity: 2.2,
    })
  );
  lanternBulb.position.set(-2.9, 2.95, -0.6);
  fieldGroup.add(lanternBulb);

  const lanternLight = new THREE.PointLight(0xffb84d, 4.5, 11);
  lanternLight.position.set(-2.9, 2.8, -0.4);
  fieldGroup.add(lanternLight);

  // Open Hard-Shell Archery Case on the table
  const kitCase = createArcheryKitCase();
  kitCase.group.position.set(0, 1.04, 0.35);
  fieldGroup.add(kitCase.group);

  // Add the 3 interactive gear items with subtle golden glow rings
  const itemStates = kitCase.items.map((item) => {
    item.mesh.position.copy(item.startPos);
    item.mesh.userData.packItemId = item.id;
    item.mesh.traverse((child) => {
      if (child.isMesh) child.userData.packItemId = item.id;
    });
    kitCase.group.add(item.mesh);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.3, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(item.startPos.x, 0.03, item.startPos.z);
    kitCase.group.add(ring);

    return {
      ...item,
      ring,
      packed: false,
      animT: 0,
    };
  });

  // Trees around twilight ground
  [
    ['round', -4.5, -3.5, 0.95],
    ['palm', 4.6, -3.2, 0.95],
    ['round', 5.2, 2.4, 0.85],
  ].forEach(([t, x, z, s]) => {
    const tree = createStylizedTree(t, s);
    tree.position.set(x, 0, z);
    fieldGroup.add(tree);
  });

  // Siddhi standing behind the packing table
  const siddhiField = createSiddhiArcher();
  siddhiField.root.position.set(0, 0, -1.25);
  siddhiField.root.rotation.y = 0;
  siddhiField.setBowVisible(false);
  fieldGroup.add(siddhiField.root);

  // --- LANTERN FOOTPATH BRIDGING FIELD TO HOME ---
  const pathGroup = new THREE.Group();
  for (let i = 0; i < 6; i++) {
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.62, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x948979, roughness: 0.9 })
    );
    stone.position.set(-2.2 + i * 1.15, -0.05, Math.sin(i * 0.8) * 0.45);
    pathGroup.add(stone);
  }
  group.add(pathGroup);

  // --- ZONE B: COZY MUMBAI BEDROOM DIORAMA (centered around x = 8, z = 0) ---
  const homeGroup = new THREE.Group();
  homeGroup.position.set(8.5, 0, 0);
  group.add(homeGroup);

  const floorMat = new THREE.MeshStandardMaterial({ color: 0xb68152, roughness: 0.72 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.35, 6.8), floorMat);
  floor.position.y = -0.175;
  floor.receiveShadow = true;
  homeGroup.add(floor);

  // Cutaway cozy walls (back wall at z = -3.2, left wall at x = -3.6)
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf7efe3, roughness: 0.85 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(7.6, 4.4, 0.25), wallMat);
  backWall.position.set(0, 2.2, -3.28);
  backWall.receiveShadow = true;
  homeGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.4, 6.8), wallMat);
  leftWall.position.set(-3.68, 2.2, 0);
  leftWall.receiveShadow = true;
  homeGroup.add(leftWall);

  // Soft woven navy-gold rug
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.04, 3.2),
    new THREE.MeshStandardMaterial({ color: 0x1e3563, roughness: 0.95 })
  );
  rug.position.set(0.3, 0.02, 0.6);
  rug.receiveShadow = true;
  homeGroup.add(rug);

  // Cozy Bed (left-back corner)
  const bedFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 0.48, 3.3),
    new THREE.MeshStandardMaterial({ color: 0x7c4f2b, roughness: 0.75 })
  );
  bedFrame.position.set(-2.1, 0.24, -1.1);
  bedFrame.castShadow = true;
  homeGroup.add(bedFrame);

  const mattress = new THREE.Mesh(
    new THREE.BoxGeometry(2.12, 0.34, 3.12),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
  );
  mattress.position.set(-2.1, 0.62, -1.1);
  homeGroup.add(mattress);

  const quilt = new THREE.Mesh(
    new THREE.BoxGeometry(2.18, 0.36, 2.15),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.88 })
  );
  quilt.position.set(-2.1, 0.64, -0.58);
  homeGroup.add(quilt);

  const pillow = new THREE.Mesh(
    new THREE.BoxGeometry(1.45, 0.24, 0.62),
    new THREE.MeshStandardMaterial({ color: 0xfff8e7, roughness: 0.85 })
  );
  pillow.position.set(-2.1, 0.88, -2.25);
  homeGroup.add(pillow);

  // Bedside nightstand + warm glowing lamp + digital alarm clock
  const nightstand = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.82, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x7c4f2b, roughness: 0.78 })
  );
  nightstand.position.set(-0.25, 0.41, -2.55);
  nightstand.castShadow = true;
  homeGroup.add(nightstand);

  // Lamp
  const lampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.18, 0.32, 12),
    new THREE.MeshStandardMaterial({ color: 0xf5be41, metalness: 0.6, roughness: 0.3 })
  );
  lampBase.position.set(-0.48, 0.98, -2.62);
  homeGroup.add(lampBase);

  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.34, 16, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xffedd5,
      emissive: 0xffb347,
      emissiveIntensity: 0.95,
      side: THREE.DoubleSide,
    })
  );
  lampShade.position.set(-0.48, 1.28, -2.62);
  homeGroup.add(lampShade);

  const roomLight = new THREE.PointLight(0xffb86b, 4.2, 10);
  roomLight.position.set(-0.3, 2.2, -1.2);
  homeGroup.add(roomLight);

  // Digital Alarm Clock (showing 11:15 PM!)
  const clockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.24, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  clockBody.position.set(0.02, 0.94, -2.35);
  homeGroup.add(clockBody);

  const clockScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.4, 0.18),
    new THREE.MeshBasicMaterial({ map: createClockScreenTexture('11:15 PM', 'ALARM • 05:00 AM') })
  );
  clockScreen.position.set(0.02, 0.94, -2.245);
  homeGroup.add(clockScreen);

  // Night Window overlooking starry sky & moon
  const windowFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.65, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.75 })
  );
  windowFrame.position.set(1.95, 2.45, -3.14);
  homeGroup.add(windowFrame);

  const windowGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(1.88, 1.44),
    new THREE.MeshBasicMaterial({ color: 0x101c42 })
  );
  windowGlass.position.set(1.95, 2.45, -3.06);
  homeGroup.add(windowGlass);

  const miniMoon = new THREE.Mesh(
    new THREE.CircleGeometry(0.22, 18),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  miniMoon.position.set(2.35, 2.75, -3.05);
  homeGroup.add(miniMoon);

  // 3D FRAMED KEEPSAKE PHOTOS OF SIDDHI ON HER BEDROOM WALL!!
  const photoMedal = createPhotoFrame(JOURNEY_CONFIG.photos.medal, 0.92, 1.12, 'STATE GOLD!');
  photoMedal.position.set(-2.3, 2.55, -3.12);
  homeGroup.add(photoMedal);

  const photoBullseye = createPhotoFrame(JOURNEY_CONFIG.photos.bullseye, 0.92, 1.12, 'ALL IN GOLD');
  photoBullseye.position.set(-0.95, 2.55, -3.12);
  homeGroup.add(photoBullseye);

  const photoSunset = createPhotoFrame(JOURNEY_CONFIG.photos.sunsetAim, 1.45, 0.92, 'EYES ON ASSAM');
  photoSunset.position.set(-3.52, 2.4, 0.65);
  photoSunset.rotation.y = Math.PI / 2;
  homeGroup.add(photoSunset);

  // Gleaming State Gold Medal hanging on wall peg next to photos!
  const medalPeg = new THREE.Group();
  medalPeg.position.set(0.22, 2.7, -3.12);
  const pegRibbon = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.55, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
  );
  pegRibbon.position.y = -0.25;
  medalPeg.add(pegRibbon);
  const pegMedal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.03, 20),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.45,
      metalness: 0.9,
      roughness: 0.18,
    })
  );
  pegMedal.rotation.x = Math.PI / 2;
  pegMedal.position.set(0, -0.56, 0.02);
  medalPeg.add(pegMedal);
  homeGroup.add(medalPeg);

  // Packed hard archery case waiting neatly by her bedroom door for the 5 AM train!
  const packedCaseAtHome = createArcheryKitCase();
  packedCaseAtHome.lidPivot.rotation.x = 0; // closed tight!
  packedCaseAtHome.group.position.set(2.15, 0, 1.35);
  packedCaseAtHome.group.rotation.y = -0.45;
  homeGroup.add(packedCaseAtHome.group);

  // Siddhi standing in her cozy room admiring her medal before sleeping
  const siddhiHome = createSiddhiArcher();
  siddhiHome.root.position.set(0.85, 0, 0.65);
  siddhiHome.root.rotation.y = -0.65;
  siddhiHome.setBowVisible(false);
  siddhiHome.setMedalVisible(true);
  siddhiHome.root.visible = false;
  homeGroup.add(siddhiHome.root);

  // Ambient twilight stars & fireflies
  const fireflyCount = 70;
  const fPos = new Float32Array(fireflyCount * 3);
  for (let i = 0; i < fireflyCount; i++) {
    fPos[i * 3] = (Math.random() - 0.5) * 32;
    fPos[i * 3 + 1] = 0.6 + Math.random() * 6.5;
    fPos[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  const fireflyGeo = new THREE.BufferGeometry();
  fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
  const fireflies = new THREE.Points(
    fireflyGeo,
    new THREE.PointsMaterial({ color: 0xffe066, size: 0.14, transparent: true, opacity: 0.82 })
  );
  group.add(fireflies);

  const celebration = createCelebrationSystem();
  group.add(celebration.group);

  // State
  let stage = 'pack'; // 'pack' | 'closing' | 'home'
  let lidCloseT = 0;
  let packedCount = 0;

  function packItem(itemId) {
    const target = itemStates.find((it) => it.id === itemId && !it.packed);
    if (!target) return false;
    target.packed = true;
    target.ring.visible = false;
    packedCount++;
    soundEngine.playPackSnap(packedCount - 1);
    callbacks.onItemPacked?.(itemId, packedCount, itemStates.length);

    if (packedCount === itemStates.length) {
      stage = 'closing';
      lidCloseT = 0;
      siddhiField.setMode('celebrate');
      soundEngine.playCaseClose();
      celebration.burst(new THREE.Vector3(-8, 2.2, 0.35), 42);
      callbacks.onAllPacked?.();
    }
    return true;
  }

  function packAll() {
    itemStates.forEach((it, idx) => {
      if (!it.packed) {
        window.setTimeout(() => packItem(it.id), idx * 240);
      }
    });
  }

  function goHome() {
    stage = 'home';
    siddhiHome.root.visible = true;
    siddhiHome.setMode('wave');
    callbacks.onArrivedHome?.();
  }

  function handlePointerHit(hitObject) {
    if (stage !== 'pack') return false;
    let obj = hitObject;
    while (obj) {
      if (obj.userData?.packItemId) {
        return packItem(obj.userData.packItemId);
      }
      obj = obj.parent;
    }
    return false;
  }

  function getInteractiveObjects() {
    return itemStates.filter((it) => !it.packed).map((it) => it.mesh);
  }

  function reset() {
    stage = 'pack';
    lidCloseT = 0;
    packedCount = 0;
    kitCase.lidPivot.rotation.x = -1.65;
    siddhiField.setMode('idle');
    siddhiHome.root.visible = false;
    itemStates.forEach((it) => {
      it.packed = false;
      it.animT = 0;
      it.mesh.position.copy(it.startPos);
      it.ring.visible = true;
    });
  }

  function getCameraPreset() {
    if (stage === 'home') {
      return {
        position: new THREE.Vector3(12.2, 3.8, 5.4),
        target: new THREE.Vector3(8.2, 1.5, -0.6),
      };
    }
    return {
      position: new THREE.Vector3(-8.0, 3.6, 5.1),
      target: new THREE.Vector3(-8.0, 1.25, 0.1),
    };
  }

  function update(dt, elapsed) {
    // Animate unpacked items hovering gently, packed items flying smoothly into foam case
    itemStates.forEach((it, idx) => {
      if (!it.packed) {
        it.mesh.position.y = it.startPos.y + Math.sin(elapsed * 3.1 + idx * 1.4) * 0.06;
        it.ring.scale.setScalar(1 + Math.sin(elapsed * 4 + idx) * 0.1);
      } else if (it.animT < 1) {
        it.animT = Math.min(1, it.animT + dt * 2.6);
        const ease = 1 - Math.pow(1 - it.animT, 3);
        it.mesh.position.lerpVectors(it.startPos, it.packedPos, ease);
        it.mesh.position.y += Math.sin(ease * Math.PI) * 0.85;
        it.mesh.rotation.x = THREE.MathUtils.lerp(it.mesh.rotation.x, it.packedRot.x, ease);
        it.mesh.rotation.y = THREE.MathUtils.lerp(it.mesh.rotation.y, it.packedRot.y, ease);
        it.mesh.rotation.z = THREE.MathUtils.lerp(it.mesh.rotation.z, it.packedRot.z, ease);
      }
    });

    if (stage === 'closing') {
      lidCloseT = Math.min(1, lidCloseT + dt * 1.15);
      // Close lid smoothly after items land
      if (lidCloseT > 0.32) {
        const lidPhase = Math.min(1, (lidCloseT - 0.32) / 0.52);
        const smoothLid = lidPhase * lidPhase * (3 - 2 * lidPhase);
        kitCase.lidPivot.rotation.x = THREE.MathUtils.lerp(-1.65, 0, smoothLid);
      }
      if (lidCloseT >= 1) {
        goHome();
      }
    }

    // Gentle firefly shimmer
    fireflies.position.y = Math.sin(elapsed * 0.9) * 0.2;
    siddhiField.update(dt, elapsed, false);
    if (siddhiHome.root.visible) {
      siddhiHome.update(dt, elapsed, false);
    }
    celebration.update(dt);
  }

  return {
    group,
    atmosphere: {
      skyTop: new THREE.Color('#191f48'),
      skyBottom: new THREE.Color('#6b4878'),
      fogColor: new THREE.Color('#2d2952'),
      sunColor: new THREE.Color('#ffb977'),
      sunIntensity: 1.15,
      sunPos: new THREE.Vector3(-12, 8, -10),
      ambientColor: new THREE.Color('#9ea9db'),
      ambientIntensity: 0.72,
    },
    get cameraPreset() {
      return getCameraPreset();
    },
    get stage() {
      return stage;
    },
    get items() {
      return itemStates.map((i) => ({ id: i.id, label: i.label, packed: i.packed }));
    },
    packItem,
    packAll,
    goHome,
    handlePointerHit,
    getInteractiveObjects,
    reset,
    update,
  };
}
