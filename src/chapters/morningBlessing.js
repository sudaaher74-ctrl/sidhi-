import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';
import { createSiddhiArcher } from '../models/siddhiArcher.js';
import { createMomCharacter } from '../models/momCharacter.js';
import { createOlaElectricScooty } from '../models/olaScooty.js';
import {
  createArcheryKitCase,
  createButterflyFlock,
  createCelebrationSystem,
  createQuoteSignboard,
  createStylizedCloud,
  createStylizedTree,
  createThoughtCloud3D,
  createTravelSuitcase,
  createWildflowerPatch,
} from '../models/props.js';
import { createGrandPhotoFrame } from './oldPanvelHome.js';
import {
  createTicketBackTexture,
  createTicketFrontTexture,
} from '../utils/textures.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * CHAPTER 4: 5:00 AM Morning Wake-Up —
 *   Beat 1 ('pack'): Pack Clothes (Suitcase) + Archery Equipment (Hard Case) with rising "I AM A CHAMPION!" mantras
 *   Beat 2 ('ticket'): Inspect & Flip Her 3D Mumbai -> Kolkata -> Assam Winning Train Ticket
 *   Beat 3 ('blessing'): Meet Mom on the Sunlit Marigold Veranda & Take Her Blessing (Maa ka Aashirwad + Dahi-Shakkar!)
 *   Beat 4 ('station-ride'): Morning Nature Ola Electric Scooty Ride from Old Panvel straight to Mumbai Railway Station!
 */
export function createMorningBlessingChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter4_MorningBlessing';

  // =========================================================================
  // ZONE 1: SUNLIT 5:00 AM BEDROOM PACKING + TICKET (centered around x = -14)
  // =========================================================================
  const packZone = new THREE.Group();
  packZone.position.set(-14, 0, 0);
  group.add(packZone);

  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(10.5, 0.35, 7.6),
    new THREE.MeshStandardMaterial({ color: 0xc8925d, roughness: 0.72 })
  );
  floor.position.y = -0.175;
  floor.receiveShadow = true;
  packZone.add(floor);

  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(10.5, 4.8, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xfff6e8, roughness: 0.85 })
  );
  backWall.position.set(0, 2.4, -3.68);
  backWall.receiveShadow = true;
  packZone.add(backWall);

  // Lush green garden surrounding the sunlit morning bedroom!
  const packLawn = new THREE.Mesh(
    new THREE.CylinderGeometry(10.8, 10.2, 0.7, 36),
    new THREE.MeshStandardMaterial({ color: 0x4ca950, roughness: 0.88 })
  );
  packLawn.position.set(0, -0.52, 0);
  packZone.add(packLawn);
  [
    ['round', -6.8, -2.5, 1.05],
    ['palm', 6.8, -2.2, 1.05],
  ].forEach(([t, x, z, s]) => {
    const tr = createStylizedTree(t, s);
    tr.position.set(x, -0.18, z);
    packZone.add(tr);
  });

  // Soft warm morning fill light so Siddhi's face & packing gear shine brightly!
  const packFill = new THREE.PointLight(0xfff1d6, 3.8, 15);
  packFill.position.set(0, 3.2, 3.8);
  packZone.add(packFill);

  // Her giant Olympic Gold Dream frame beaming warmly behind her as she packs!
  const olympicPoster = createGrandPhotoFrame(
    JOURNEY_CONFIG.photos.olympicDream,
    2.1,
    2.75,
    '★ I AM A CHAMPION ★',
    true
  );
  olympicPoster.position.set(-1.35, 2.75, -3.5);
  packZone.add(olympicPoster);

  // Open Travel Suitcase (left) & Open Archery Kit Case (right) on packing mat!
  const suitcase = createTravelSuitcase();
  suitcase.group.position.set(-1.55, 0.02, 0.55);
  suitcase.group.rotation.y = 0.16;
  packZone.add(suitcase.group);

  const bowCase = createArcheryKitCase();
  bowCase.group.position.set(1.25, 0.02, 0.55);
  bowCase.group.rotation.y = -0.12;
  packZone.add(bowCase.group);

  // 4 Interactive Packable Items (1 Clothes stack into Suitcase + 3 Archery items into Bow Case!)
  const packableItems = [
    {
      id: 'clothes',
      label: 'Jerseys & Clothes',
      mesh: suitcase.clothesStack,
      parentGroup: suitcase.group,
      startPos: new THREE.Vector3(-0.3, 0.34, 1.32),
      packedPos: new THREE.Vector3(0, 0.25, 0.02),
      packedRot: new THREE.Euler(0, 0, 0),
    },
    ...bowCase.items.map((it) => ({
      ...it,
      parentGroup: bowCase.group,
    })),
  ].map((item) => {
    item.mesh.position.copy(item.startPos);
    item.mesh.userData.packItemId = item.id;
    item.mesh.traverse((child) => {
      if (child.isMesh) child.userData.packItemId = item.id;
    });
    item.parentGroup.add(item.mesh);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.24, 0.31, 24),
      new THREE.MeshBasicMaterial({
        color: 0xfacc15,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.85,
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(item.startPos.x, 0.04, item.startPos.z);
    item.parentGroup.add(ring);

    return {
      ...item,
      ring,
      packed: false,
      animT: 0,
    };
  });

  // Siddhi standing energized in her sunlit bedroom!
  const siddhiPack = createSiddhiArcher();
  siddhiPack.root.position.set(0, 0, -1.25);
  siddhiPack.setBowVisible(false);
  siddhiPack.setMedalVisible(true);
  packZone.add(siddhiPack.root);

  // Rising Radiant Champion Slogan Bubble positioned cleanly to the RIGHT (never blocking Olympic portrait or Siddhi!)
  const mantraSprites = JOURNEY_CONFIG.championMantras.map((txt, idx) => {
    const sp = createThoughtCloud3D(txt, 'champion', 0.82);
    sp.position.set(2.15, 2.9, -1.1);
    sp.visible = idx === 0;
    packZone.add(sp);
    return sp;
  });

  // --- INTERACTIVE 3D TRAIN TICKET (floats gracefully forward in Beat 2 'ticket') ---
  const ticketPivot = new THREE.Group();
  ticketPivot.position.set(0, 2.25, 2.15);
  ticketPivot.visible = false;
  packZone.add(ticketPivot);

  const goldEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.24,
    metalness: 0.85,
  });
  const ticketMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 1.92, 0.048),
    [
      goldEdgeMat,
      goldEdgeMat,
      goldEdgeMat,
      goldEdgeMat,
      new THREE.MeshStandardMaterial({ map: createTicketFrontTexture(), roughness: 0.3, metalness: 0.14 }),
      new THREE.MeshStandardMaterial({ map: createTicketBackTexture(), roughness: 0.3, metalness: 0.14 }),
    ]
  );
  ticketMesh.castShadow = true;
  ticketMesh.userData.isTicket = true;
  ticketPivot.add(ticketMesh);

  // =========================================================================
  // ZONE 2: SUNLIT MARIGOLD GARDEN VERANDA — MOM'S BLESSING (centered around x = 0)
  // =========================================================================
  const verandaZone = new THREE.Group();
  verandaZone.position.set(0, 0, 0);
  group.add(verandaZone);

  // Lush nature garden base around home veranda
  const lawn = new THREE.Mesh(
    new THREE.CylinderGeometry(9.5, 8.8, 0.7, 36),
    new THREE.MeshStandardMaterial({ color: 0x4ca950, roughness: 0.88 })
  );
  lawn.position.y = -0.35;
  lawn.receiveShadow = true;
  verandaZone.add(lawn);

  // Stone courtyard porch step
  const porch = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 0.24, 4.4),
    new THREE.MeshStandardMaterial({ color: 0xebd8be, roughness: 0.78 })
  );
  porch.position.set(0, 0.12, -0.8);
  porch.receiveShadow = true;
  verandaZone.add(porch);

  // Home Entrance Doorway Arch with Festive Orange & Gold Marigold Toran Garland!
  const doorWall = new THREE.Mesh(
    new THREE.BoxGeometry(6.4, 4.1, 0.35),
    new THREE.MeshStandardMaterial({ color: 0xfff3e0, roughness: 0.84 })
  );
  doorWall.position.set(0, 2.15, -2.85);
  verandaZone.add(doorWall);

  const doorway = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 2.7, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x7c4a27, roughness: 0.7 })
  );
  doorway.position.set(0, 1.45, -2.85);
  verandaZone.add(doorway);

  // Marigold Toran beads strung over doorway!
  const marigoldColors = [0xf97316, 0xfacc15];
  for (let m = -8; m <= 8; m++) {
    const t = m / 8;
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 8, 8),
      new THREE.MeshStandardMaterial({ color: marigoldColors[Math.abs(m) % 2], roughness: 0.65 })
    );
    bead.position.set(t * 1.15, 2.82 - (1 - t * t) * 0.24, -2.58);
    verandaZone.add(bead);
  }

  // Sacred Terracotta Tulsi Planter beside the veranda!
  const tulsiPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.24, 0.55, 8),
    new THREE.MeshStandardMaterial({ color: 0xc25934, roughness: 0.82 })
  );
  tulsiPot.position.set(2.35, 0.5, -1.6);
  verandaZone.add(tulsiPot);
  const tulsiBush = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.34, 1),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.78 })
  );
  tulsiBush.position.set(2.35, 0.96, -1.6);
  verandaZone.add(tulsiBush);

  // Surrounding lush Panvel trees & wildflowers
  [
    ['round', -6.2, -2.2, 1.05],
    ['palm', 6.4, -2.4, 1.1],
    ['round', -5.4, 3.8, 0.9],
  ].forEach(([t, x, z, s]) => {
    const tr = createStylizedTree(t, s);
    tr.position.set(x, 0, z);
    verandaZone.add(tr);
  });
  const verandaFlowers = createWildflowerPatch(24, 7.8);
  verandaZone.add(verandaFlowers);

  // 3D MOM CHARACTER holding brass dahi-shakkar bowl!
  const mom = createMomCharacter();
  mom.root.position.set(-0.95, 0.24, -0.8);
  mom.root.rotation.y = Math.PI / 2 - 0.15;
  verandaZone.add(mom.root);

  // Siddhi standing right across from Mom on the sunlit veranda
  const siddhiVeranda = createSiddhiArcher();
  siddhiVeranda.root.position.set(1.15, 0.24, -0.55);
  siddhiVeranda.root.rotation.y = -Math.PI / 2 + 0.15;
  siddhiVeranda.setBowVisible(false);
  siddhiVeranda.setMedalVisible(true);
  verandaZone.add(siddhiVeranda.root);

  // Packed suitcase & bow case waiting right beside the porch
  const porchCase = createArcheryKitCase();
  porchCase.lidPivot.rotation.x = 0;
  porchCase.group.position.set(2.1, 0.24, 0.65);
  porchCase.group.rotation.y = -0.35;
  verandaZone.add(porchCase.group);

  // Warm Golden Blessing Aura Ring + Floating Blessing Cloud (reveals when taking Aashirwad!)
  const blessingAura = new THREE.Mesh(
    new THREE.RingGeometry(0.75, 1.75, 36),
    new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    })
  );
  blessingAura.rotation.x = -Math.PI / 2;
  blessingAura.position.set(0.0, 0.28, -0.68);
  verandaZone.add(blessingAura);

  const blessingCloud = createThoughtCloud3D(
    'Maa ka Aashirwad — Go Win Gold, Beta! 💛🙏',
    'champion',
    1.25
  );
  blessingCloud.position.set(0.0, 2.95, -0.65);
  blessingCloud.visible = false;
  verandaZone.add(blessingCloud);

  // =========================================================================
  // ZONE 3: MORNING NATURE OLA ELECTRIC SCOOTY RIDE -> MUMBAI RAILWAY STATION!
  // (centered x = +16 .. +68)
  // =========================================================================
  const stationZone = new THREE.Group();
  group.add(stationZone);

  const stationCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(14, 0.08, 2),
    new THREE.Vector3(28, 0.08, -3),
    new THREE.Vector3(44, 0.08, 3),
    new THREE.Vector3(60, 0.08, -1),
  ]);

  const rideGround = new THREE.Mesh(
    new THREE.BoxGeometry(62, 1.8, 38),
    new THREE.MeshStandardMaterial({ color: 0x4fb356, roughness: 0.9 })
  );
  rideGround.position.set(38, -0.92, 0);
  rideGround.receiveShadow = true;
  stationZone.add(rideGround);

  // Smooth morning road ribbon
  const up = new THREE.Vector3(0, 1, 0);
  const segs = 60;
  const rPts = stationCurve.getPoints(segs);
  const rGeo = new THREE.BufferGeometry();
  const rVerts = [];
  const rIdx = [];
  for (let i = 0; i <= segs; i++) {
    const p = rPts[i];
    const t = stationCurve.getTangentAt(i / segs).normalize();
    const right = new THREE.Vector3().crossVectors(t, up).normalize();
    const l = p.clone().addScaledVector(right, -1.9);
    const r = p.clone().addScaledVector(right, 1.9);
    rVerts.push(l.x, 0.04, l.z, r.x, 0.04, r.z);
    if (i < segs) {
      const a = i * 2;
      rIdx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  rGeo.setAttribute('position', new THREE.Float32BufferAttribute(rVerts, 3));
  rGeo.setIndex(rIdx);
  rGeo.computeVertexNormals();
  const rideRoad = new THREE.Mesh(
    rGeo,
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 })
  );
  rideRoad.receiveShadow = true;
  stationZone.add(rideRoad);

  // Lush fresh morning emerald hills, trees & wildflowers along the ride to the station!
  [
    [22, -14, 10, 6.8, 0x22c55e],
    [40, -16, 13, 8.6, 0x16a34a],
    [56, -14, 10, 7.2, 0x15803d],
  ].forEach(([x, z, r, h, col]) => {
    const hill = new THREE.Mesh(
      new THREE.ConeGeometry(r, h, 8),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.88 })
    );
    hill.position.set(x, h * 0.5 - 0.4, z);
    stationZone.add(hill);
  });

  for (let i = 0; i < 10; i++) {
    const u = 0.08 + (i / 9) * 0.8;
    const p = stationCurve.getPointAt(u);
    const t = stationCurve.getTangentAt(u).normalize();
    const right = new THREE.Vector3().crossVectors(t, up).normalize();
    const side = i % 2 === 0 ? 1 : -1;
    const tree = createStylizedTree(i % 2 === 0 ? 'palm' : 'round', 1.05);
    tree.position.copy(p).addScaledVector(right, side * 4.5);
    tree.position.y = 0;
    stationZone.add(tree);
  }

  const stationSign = createQuoteSignboard(
    'MUMBAI STATION',
    'ASSAM EXPRESS AWAITS! 🚂',
    0.95,
    '#facc15'
  );
  stationSign.position.set(57.5, 0, -5.8);
  stationSign.rotation.y = -0.35;
  stationZone.add(stationSign);

  // Stylized Mumbai Railway Station Entrance Arch at the end of the morning road!
  const stationFacade = new THREE.Group();
  stationFacade.position.set(64.5, 0, -1.2);
  stationFacade.rotation.y = -Math.PI / 2;
  const stStone = new THREE.MeshStandardMaterial({ color: 0xebbf8d, roughness: 0.72 });
  const stDome = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.55 });
  const stHall = new THREE.Mesh(new THREE.BoxGeometry(9.5, 4.4, 3.8), stStone);
  stHall.position.y = 2.2;
  stHall.castShadow = true;
  stationFacade.add(stHall);
  const stCupola = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    stDome
  );
  stCupola.position.y = 4.35;
  stationFacade.add(stCupola);
  stationZone.add(stationFacade);

  // Ola Electric Scooty carrying Siddhi + packed luggage to Mumbai Station!
  const morningScooty = createOlaElectricScooty(0x16a39a);
  morningScooty.setNightGlow(0.15);
  // Extra mini red suitcase stacked cleanly on rear rack!
  const miniSuitcase = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.32, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xe11d48, roughness: 0.4 })
  );
  miniSuitcase.position.set(0, 1.05, -0.82);
  morningScooty.group.add(miniSuitcase);
  stationZone.add(morningScooty.group);

  const siddhiRider = createSiddhiArcher();
  siddhiRider.setBowVisible(false);
  siddhiRider.setMedalVisible(true);
  siddhiRider.setMode('ride');
  morningScooty.riderSeatMount.add(siddhiRider.root);

  // Ambient butterflies, clouds & celebration burst system
  const butterflies = createButterflyFlock(10, 20);
  group.add(butterflies.group);

  const clouds = [
    createStylizedCloud(1.4, 0xfff5e6),
    createStylizedCloud(1.5, 0xffffff),
    createStylizedCloud(1.3, 0xffe8cc),
  ];
  clouds[0].position.set(-10, 11, -10);
  clouds[1].position.set(22, 12.5, -12);
  clouds[2].position.set(50, 12, -10);
  clouds.forEach((c) => group.add(c));

  const celebration = createCelebrationSystem();
  group.add(celebration.group);

  // --- AUTOMATIC ~16.5-SECOND MORNING SEND-OFF CINEMA!
  // 0.0s -> Auto-packs clothes, white bow, purple arrows & sleeves with rising Champion slogans!
  // 4.8s -> 3D Mumbai -> Kolkata -> Assam Winning Ticket floats up cleanly (tap anytime to flip!)
  // 9.0s -> Sunlit Marigold Veranda: Mom gives dahi-shakkar & Maa ka Aashirwad blessing!
  // 13.0s -> Ola Electric Scooty morning nature ride straight to Mumbai Railway Station!
  let beat = 'pack'; // 'pack' | 'ticket' | 'blessing' | 'station-ride'
  let packedCount = 0;
  let closingLids = false;
  let lidT = 0;
  let activeMantraIdx = 0;
  let seqTime = 0;
  let autoPackIndex = 0;
  let autoBlessTriggered = false;
  let seqFinished = false;

  let ticketFlipped = false;
  let ticketFlipAngle = 0;
  let pointerX = 0;
  let pointerY = 0;

  let blessingTaken = false;
  let blessingAnimT = 0;

  let rideProgress = 0.04;
  let ridePlaying = false;
  let arrivedStation = false;

  function showMantra(idx) {
    activeMantraIdx = idx % mantraSprites.length;
    mantraSprites.forEach((sp, i) => {
      sp.visible = i === activeMantraIdx;
    });
  }

  function packItem(id) {
    const it = packableItems.find((x) => x.id === id && !x.packed);
    if (!it) return false;
    it.packed = true;
    it.ring.visible = false;
    packedCount++;
    soundEngine.playPackSnap(packedCount - 1);
    showMantra(packedCount - 1);
    celebration.burst(new THREE.Vector3(-14, 2.3, 0.2), 24);
    callbacks.onItemPacked?.(id, packedCount, packableItems.length);

    if (packedCount === packableItems.length) {
      closingLids = true;
      lidT = 0;
      siddhiPack.setMode('celebrate');
      soundEngine.playCaseClose();
      celebration.burst(new THREE.Vector3(-14, 2.6, 0.4), 52);
      callbacks.onAllPacked?.();
    }
    return true;
  }

  function packAll() {
    packableItems.forEach((it, i) => {
      if (!it.packed) {
        window.setTimeout(() => packItem(it.id), i * 230);
      }
    });
  }

  function flipTicket() {
    ticketFlipped = !ticketFlipped;
    soundEngine.playClick();
  }

  function takeMomBlessing() {
    if (blessingTaken) return;
    blessingTaken = true;
    blessingAnimT = 0;
    mom.setBlessing(true);
    siddhiVeranda.setMode('bow_blessing');
    blessingCloud.visible = true;
    soundEngine.playBlessingGlow();
    celebration.burst(new THREE.Vector3(0, 2.1, -0.68), 65);
    callbacks.onBlessingTaken?.();

    window.setTimeout(() => {
      if (beat === 'blessing') {
        siddhiVeranda.setMode('wave');
      }
    }, 2400);
  }

  function setBeat(newBeat) {
    beat = newBeat;
    ticketPivot.visible = beat === 'ticket';

    if (beat === 'ticket') {
      ticketFlipped = false;
      ticketFlipAngle = 0;
      soundEngine.playMorningChime();
    } else if (beat === 'blessing') {
      mom.setBlessing(blessingTaken);
      blessingCloud.visible = blessingTaken;
    } else if (beat === 'station-ride') {
      rideProgress = 0.04;
      ridePlaying = true;
      arrivedStation = false;
      soundEngine.playScootyChime();
    }

    callbacks.onBeatChange?.(beat);
  }

  function setPointer(nx, ny) {
    pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    pointerY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  function handlePointerHit(hitObj) {
    if (beat === 'pack') {
      let o = hitObj;
      while (o) {
        if (o.userData?.packItemId) return packItem(o.userData.packItemId);
        o = o.parent;
      }
    } else if (beat === 'ticket' && hitObj?.userData?.isTicket) {
      flipTicket();
      return true;
    }
    return false;
  }

  function getInteractiveObjects() {
    if (beat === 'pack') return packableItems.filter((x) => !x.packed).map((x) => x.mesh);
    if (beat === 'ticket') return [ticketMesh];
    return [];
  }

  function getCameraPreset() {
    if (beat === 'pack') {
      return {
        position: new THREE.Vector3(-14.0, 3.6, 5.8),
        target: new THREE.Vector3(-14.0, 1.5, -0.2),
      };
    }
    if (beat === 'ticket') {
      return {
        position: new THREE.Vector3(-14.0, 2.5, 6.5),
        target: new THREE.Vector3(-14.0, 2.2, 1.4),
      };
    }
    if (beat === 'blessing') {
      return {
        position: new THREE.Vector3(0.2, 2.55, 5.15),
        target: new THREE.Vector3(0.0, 1.35, -0.75),
      };
    }
    // 'station-ride'
    const u = THREE.MathUtils.clamp(rideProgress, 0.02, 0.96);
    const pt = stationCurve.getPointAt(u);
    return {
      position: new THREE.Vector3(pt.x - 6.2, 4.1, pt.z + 8.6),
      target: new THREE.Vector3(pt.x + 2.5, 1.35, pt.z),
    };
  }

  function reset() {
    beat = 'pack';
    packedCount = 0;
    closingLids = false;
    lidT = 0;
    seqTime = 0;
    autoPackIndex = 0;
    autoBlessTriggered = false;
    seqFinished = false;
    suitcase.lidPivot.rotation.x = -1.65;
    bowCase.lidPivot.rotation.x = -1.65;
    siddhiPack.setMode('idle');
    showMantra(0);
    packableItems.forEach((it) => {
      it.packed = false;
      it.animT = 0;
      it.mesh.position.copy(it.startPos);
      it.ring.visible = true;
    });
    ticketPivot.visible = false;
    blessingTaken = false;
    blessingAnimT = 0;
    blessingAura.material.opacity = 0;
    blessingCloud.visible = false;
    mom.setBlessing(false);
    siddhiVeranda.root.position.set(1.15, 0.24, -0.55);
    siddhiVeranda.setMode('idle');
    rideProgress = 0.04;
    ridePlaying = false;
    arrivedStation = false;
  }

  function onEnter() {
    soundEngine.playMorningChime();
    callbacks.onBeatChange?.('pack');
  }

  function update(dt, elapsed) {
    // Seamless ~17s morning sequence: auto-pack -> 3D ticket -> Maa's blessing -> Ola ride to station!
    if (!seqFinished) {
      seqTime += dt;
      if (beat === 'pack') {
        const nextPackTime = 0.75 + autoPackIndex * 0.82;
        if (autoPackIndex < packableItems.length && seqTime >= nextPackTime) {
          packItem(packableItems[autoPackIndex].id);
          autoPackIndex++;
        }
        if (seqTime >= 4.9) {
          setBeat('ticket');
        }
      } else if (beat === 'ticket' && seqTime >= 9.0) {
        setBeat('blessing');
      } else if (beat === 'blessing') {
        if (!autoBlessTriggered && seqTime >= 10.1) {
          autoBlessTriggered = true;
          takeMomBlessing();
        }
        if (seqTime >= 13.4) {
          setBeat('station-ride');
        }
      }
    }

    // Pack items flying cleanly into suitcase & bow case
    packableItems.forEach((it, idx) => {
      if (!it.packed) {
        it.mesh.position.y = it.startPos.y + Math.sin(elapsed * 3.1 + idx) * 0.05;
        it.ring.scale.setScalar(1 + Math.sin(elapsed * 4 + idx) * 0.1);
      } else if (it.animT < 1) {
        it.animT = Math.min(1, it.animT + dt * 2.8);
        const e = 1 - Math.pow(1 - it.animT, 3);
        it.mesh.position.lerpVectors(it.startPos, it.packedPos, e);
        it.mesh.position.y += Math.sin(e * Math.PI) * 0.85;
        it.mesh.rotation.x = THREE.MathUtils.lerp(it.mesh.rotation.x, it.packedRot.x, e);
        it.mesh.rotation.y = THREE.MathUtils.lerp(it.mesh.rotation.y, it.packedRot.y, e);
        it.mesh.rotation.z = THREE.MathUtils.lerp(it.mesh.rotation.z, it.packedRot.z, e);
      }
    });

    if (closingLids) {
      lidT = Math.min(1, lidT + dt * 1.45);
      if (lidT > 0.25) {
        const p = Math.min(1, (lidT - 0.25) / 0.55);
        const s = p * p * (3 - 2 * p);
        suitcase.lidPivot.rotation.x = THREE.MathUtils.lerp(-1.65, 0, s);
        bowCase.lidPivot.rotation.x = THREE.MathUtils.lerp(-1.65, 0, s);
      }
    }

    // Float Champion Mantra cloud gently
    mantraSprites[activeMantraIdx].position.y = 2.9 + Math.sin(elapsed * 2.4) * 0.08;

    // 3D Ticket smooth gentle showcase sway & tap-to-flip
    if (ticketPivot.visible) {
      const goalY = ticketFlipped ? Math.PI : 0;
      ticketFlipAngle = THREE.MathUtils.lerp(ticketFlipAngle, goalY, Math.min(1, dt * 7.5));
      ticketPivot.position.y = 2.25 + Math.sin(elapsed * 2.1) * 0.07;
      ticketPivot.rotation.y = THREE.MathUtils.lerp(
        ticketPivot.rotation.y,
        ticketFlipAngle + pointerX * 0.22 + Math.sin(elapsed * 1.3) * 0.06,
        Math.min(1, dt * 8)
      );
      ticketPivot.rotation.x = THREE.MathUtils.lerp(
        ticketPivot.rotation.x,
        -pointerY * 0.12,
        Math.min(1, dt * 8)
      );
    }

    // Mom's Blessing gentle walk-closer & golden aura shimmer!
    if (blessingTaken) {
      blessingAnimT = Math.min(1, blessingAnimT + dt * 0.95);
      siddhiVeranda.root.position.x = THREE.MathUtils.lerp(1.15, 0.42, blessingAnimT);
      blessingAura.material.opacity = 0.42 + Math.sin(elapsed * 3.5) * 0.16;
      blessingAura.rotation.z = elapsed * 0.45;
      blessingCloud.position.y = 2.95 + Math.sin(elapsed * 2.2) * 0.08;
    }

    // Morning Ola Electric Scooty ride (~5s dash to Mumbai Railway Station!)
    if (beat === 'station-ride' && ridePlaying) {
      rideProgress = Math.min(0.96, rideProgress + dt * 0.185);
      morningScooty.spinWheels(dt * 16);
      if (rideProgress >= 0.955 && !arrivedStation) {
        arrivedStation = true;
        ridePlaying = false;
        seqFinished = true;
        soundEngine.playTrainHorn();
        callbacks.onArrivedStation?.();
      }
    }

    const su = THREE.MathUtils.clamp(rideProgress, 0.02, 0.96);
    const sp = stationCurve.getPointAt(su);
    const st = stationCurve.getTangentAt(su);
    morningScooty.group.position.set(sp.x, sp.y + Math.sin(elapsed * 15) * 0.012, sp.z);
    morningScooty.group.lookAt(sp.x + st.x, sp.y, sp.z + st.z);

    siddhiPack.update(dt, elapsed, false);
    siddhiVeranda.update(dt, elapsed, false);
    siddhiRider.update(dt, elapsed, false);
    mom.update(dt, elapsed);
    butterflies.update(elapsed);
    celebration.update(dt);
  }

  return {
    group,
    atmosphere: {
      skyTop: new THREE.Color('#ff9b6a'),
      skyBottom: new THREE.Color('#fff2cc'),
      fogColor: new THREE.Color('#ffdca8'),
      sunColor: new THREE.Color('#ffe09e'),
      sunIntensity: 2.25,
      sunPos: new THREE.Vector3(14, 15, -10),
      ambientColor: new THREE.Color('#fff1d6'),
      ambientIntensity: 1.05,
    },
    get cameraPreset() {
      return getCameraPreset();
    },
    get beat() {
      return beat;
    },
    get items() {
      return packableItems.map((x) => ({ id: x.id, label: x.label, packed: x.packed }));
    },
    get allPacked() {
      return packedCount === packableItems.length;
    },
    get blessingTaken() {
      return blessingTaken;
    },
    get arrivedStation() {
      return arrivedStation;
    },
    setBeat,
    packItem,
    packAll,
    flipTicket,
    takeMomBlessing,
    setPointer,
    handlePointerHit,
    getInteractiveObjects,
    reset,
    onEnter,
    update,
  };
}
