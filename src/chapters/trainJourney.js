import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';
import { createCoachTexture, createSignboardTexture } from '../utils/textures.js';
import {
  createQuoteSignboard,
  createStylizedCloud,
  createStylizedTree,
} from '../models/props.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * Stylized WAP-7 Indian Railways Electric Locomotive
 */
function createLocomotive() {
  const loco = new THREE.Group();

  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xc82333, roughness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.25,
    metalness: 0.75,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    roughness: 0.12,
    metalness: 0.7,
  });

  // Lower chassis
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.32, 4.4), darkMat);
  chassis.position.y = 0.36;
  chassis.castShadow = true;
  loco.add(chassis);

  // Main upper body
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.28, 3.85), whiteMat);
  body.position.set(0, 1.14, -0.1);
  body.castShadow = true;
  loco.add(body);

  // Red & gold express stripes along both sides
  const redStripe = new THREE.Mesh(new THREE.BoxGeometry(1.41, 0.34, 3.88), redMat);
  redStripe.position.set(0, 0.88, -0.1);
  loco.add(redStripe);

  const goldStripe = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 3.9), goldMat);
  goldStripe.position.set(0, 1.09, -0.1);
  loco.add(goldStripe);

  // Aerodynamic sloped nose (+Z front!)
  const nose = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.02, 0.75), redMat);
  nose.position.set(0, 0.96, 1.98);
  nose.rotation.x = 0.26;
  nose.castShadow = true;
  loco.add(nose);

  // Front windshield
  const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.44, 0.08), glassMat);
  windshield.position.set(0, 1.44, 1.88);
  windshield.rotation.x = -0.25;
  loco.add(windshield);

  // Roof fairing + classic electric pantograph
  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.18, 3.6), darkMat);
  roof.position.set(0, 1.85, -0.1);
  loco.add(roof);

  const pantoBase = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.08, 0.7), goldMat);
  pantoBase.position.set(0, 1.98, -0.45);
  loco.add(pantoBase);
  const pantoArm1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.06), goldMat);
  pantoArm1.position.set(0, 2.26, -0.62);
  pantoArm1.rotation.x = 0.45;
  loco.add(pantoArm1);
  const pantoArm2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.65, 0.06), goldMat);
  pantoArm2.position.set(0, 2.26, -0.28);
  pantoArm2.rotation.x = -0.45;
  loco.add(pantoArm2);
  const pantoBar = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.05, 0.08), goldMat);
  pantoBar.position.set(0, 2.54, -0.45);
  loco.add(pantoBar);

  // Twin glowing headlights + volumetric beam cones
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xffd166,
    emissiveIntensity: 2.5,
  });
  [-0.42, 0.42].forEach((hx) => {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), headlightMat);
    bulb.position.set(hx, 0.85, 2.25);
    loco.add(bulb);
  });

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffe8a3,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.85, 8.5, 16, 1, true), beamMat);
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(0, 0.78, 6.45);
  loco.add(beam);

  const headLight = new THREE.PointLight(0xffdf8c, 3.0, 14);
  headLight.position.set(0, 1.0, 3.2);
  loco.add(headLight);

  // Rotating wheelsets
  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 1.54, 14);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.7,
    roughness: 0.35,
  });
  [-1.45, -0.65, 0.75, 1.55].forEach((wz) => {
    const axle = new THREE.Mesh(wheelGeo, wheelMat);
    axle.position.set(0, 0.24, wz);
    loco.add(axle);
    wheels.push(axle);
  });

  return { group: loco, wheels, beamMat, headLight };
}

/**
 * Stylized LHB Indian Railways Passenger Coach with warm illuminated windows
 */
function createCoach(label) {
  const coach = new THREE.Group();
  const sideTex = createCoachTexture(label);

  const sideMat = new THREE.MeshStandardMaterial({
    map: sideTex,
    roughness: 0.38,
    metalness: 0.12,
    emissive: new THREE.Color(0xffb84d),
    emissiveMap: sideTex,
    emissiveIntensity: 0.22,
  });
  const endMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.45 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 });

  const body = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.32, 4.25), [
    sideMat,
    sideMat,
    roofMat,
    endMat,
    endMat,
    endMat,
  ]);
  body.position.y = 1.12;
  body.castShadow = true;
  coach.add(body);

  // Rounded roof top + AC units
  const roofTop = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.16, 4.15), roofMat);
  roofTop.position.y = 1.84;
  coach.add(roofTop);

  // Undercarriage & rotating bogie wheels
  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.26, 4.32),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
  );
  chassis.position.y = 0.35;
  coach.add(chassis);

  const wheels = [];
  const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 1.48, 12);
  wheelGeo.rotateZ(Math.PI / 2);
  const wheelMat = new THREE.MeshStandardMaterial({
    color: 0x334155,
    metalness: 0.65,
    roughness: 0.4,
  });
  [-1.55, -0.95, 0.95, 1.55].forEach((wz) => {
    const axle = new THREE.Mesh(wheelGeo, wheelMat);
    axle.position.set(0, 0.22, wz);
    coach.add(axle);
    wheels.push(axle);
  });

  return { group: coach, wheels, sideMat };
}

/**
 * Iconic 3D Stylized Kolkata Howrah Cantilever Bridge!
 */
function createHowrahBridge() {
  const bridge = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.62,
    roughness: 0.42,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x94a3b8,
    metalness: 0.55,
    roughness: 0.45,
  });
  const lampMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffb703,
    emissiveIntensity: 2.0,
  });

  // Bridge deck flanking track
  const deck = new THREE.Mesh(new THREE.BoxGeometry(22, 0.32, 4.2), steelMat);
  deck.position.y = -0.22;
  bridge.add(deck);

  // Twin iconic Howrah cantilever towers on both sides of the river
  [-6.2, 6.2].forEach((tx) => {
    [-1.9, 1.9].forEach((tz) => {
      const tower = new THREE.Mesh(new THREE.BoxGeometry(0.42, 7.6, 0.42), steelMat);
      tower.position.set(tx, 3.6, tz);
      tower.castShadow = true;
      bridge.add(tower);

      // Warm bridge crown light
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), lampMat);
      bulb.position.set(tx, 7.55, tz);
      bridge.add(bulb);
    });

    // Crossbeams linking left & right tower piers
    [3.8, 5.8, 7.1].forEach((ty) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 4.1), accentMat);
      beam.position.set(tx, ty, 0);
      bridge.add(beam);
    });
  });

  // Sweeping cantilever truss chords connecting both towers across the span
  [-1.9, 1.9].forEach((tz) => {
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-10.8, 0.4, tz),
      new THREE.Vector3(-6.2, 7.2, tz),
      new THREE.Vector3(-2.6, 3.9, tz),
      new THREE.Vector3(0, 3.4, tz),
      new THREE.Vector3(2.6, 3.9, tz),
      new THREE.Vector3(6.2, 7.2, tz),
      new THREE.Vector3(10.8, 0.4, tz),
    ]);
    const chord = new THREE.Mesh(
      new THREE.TubeGeometry(archCurve, 28, 0.14, 8, false),
      steelMat
    );
    bridge.add(chord);

    // Vertical suspender hangers along span
    for (let x = -9.5; x <= 9.5; x += 1.9) {
      const h = x === 0 ? 3.4 : Math.abs(x) > 6.5 ? 2.6 : 4.2;
      const hanger = new THREE.Mesh(new THREE.BoxGeometry(0.1, h, 0.1), accentMat);
      hanger.position.set(x, h * 0.5, tz);
      bridge.add(hanger);
    }
  });

  return bridge;
}

/**
 * Cute Stylized Kolkata Yellow Ambassador Taxi
 */
function createYellowTaxi() {
  const taxi = new THREE.Group();
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });

  const base = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.45, 0.8), yellowMat);
  base.position.y = 0.34;
  taxi.add(base);
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.4, 0.72), yellowMat);
  cabin.position.set(-0.08, 0.72, 0);
  taxi.add(cabin);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.1, 0.82), darkMat);
  stripe.position.y = 0.3;
  taxi.add(stripe);
  [
    [-0.48, 0.4],
    [0.48, 0.4],
    [-0.48, -0.4],
    [0.48, -0.4],
  ].forEach(([wx, wz]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10), darkMat);
    w.rotation.x = Math.PI / 2;
    w.position.set(wx, 0.16, wz);
    taxi.add(w);
  });
  return taxi;
}

/**
 * CHAPTER 4: The 3D Indian Express Train Journey (Mumbai -> Night Express -> Kolkata -> Assam!)
 */
export function createTrainJourneyChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter4_TrainJourney';

  // Sweeping miniature S-curve track spanning 136 units!
  const trackCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-68, 0.2, 6),
    new THREE.Vector3(-48, 0.2, -3),
    new THREE.Vector3(-26, 0.2, -9),
    new THREE.Vector3(-6, 0.2, 4),
    new THREE.Vector3(14, 0.2, 8),
    new THREE.Vector3(34, 0.2, -4),
    new THREE.Vector3(52, 0.2, -6),
    new THREE.Vector3(68, 0.2, 2),
  ]);

  // Stylized sculpted terrain strips underneath the railway
  const groundSegments = [
    { x: -51, w: 38, color: 0xd9a86c }, // Mumbai warm coastal sand/park
    { x: -15, w: 36, color: 0x3b4d44 }, // Night Express Deccan plains
    { x: 18, w: 30, color: 0x568d54 },  // Kolkata Bengal plains
    { x: 52, w: 38, color: 0x2d8a4e },  // Assam lush emerald tea hills!
  ];
  groundSegments.forEach((seg) => {
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(seg.w, 1.8, 42),
      new THREE.MeshStandardMaterial({ color: seg.color, roughness: 0.88 })
    );
    slab.position.set(seg.x, -0.95, 0);
    slab.receiveShadow = true;
    group.add(slab);
  });

  // Railroad gravel bed + wooden sleepers + twin steel rails along the spline!
  const sleeperMat = new THREE.MeshStandardMaterial({ color: 0x5c3c24, roughness: 0.88 });
  const sleeperGeo = new THREE.BoxGeometry(2.1, 0.1, 0.26);
  const sleeperCount = 190;
  const sleeperInst = new THREE.InstancedMesh(sleeperGeo, sleeperMat, sleeperCount);
  const dummy = new THREE.Object3D();
  const up = new THREE.Vector3(0, 1, 0);

  const railPointsL = [];
  const railPointsR = [];
  for (let i = 0; i < sleeperCount; i++) {
    const u = i / (sleeperCount - 1);
    const pt = trackCurve.getPointAt(u);
    const tan = trackCurve.getTangentAt(u).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();

    dummy.position.set(pt.x, pt.y - 0.12, pt.z);
    dummy.lookAt(pt.x + tan.x, pt.y - 0.12 + tan.y, pt.z + tan.z);
    dummy.updateMatrix();
    sleeperInst.setMatrixAt(i, dummy.matrix);

    if (i % 2 === 0) {
      railPointsL.push(pt.clone().addScaledVector(right, -0.62));
      railPointsR.push(pt.clone().addScaledVector(right, 0.62));
    }
  }
  sleeperInst.receiveShadow = true;
  group.add(sleeperInst);

  const railMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.78,
    roughness: 0.25,
  });
  [railPointsL, railPointsR].forEach((pts) => {
    const rc = new THREE.CatmullRomCurve3(pts);
    const rail = new THREE.Mesh(new THREE.TubeGeometry(rc, 140, 0.055, 6, false), railMat);
    group.add(rail);
  });

  // --- ZONE 1: MUMBAI (CSMT Station Arch + Arabian Sea + Palms) ---
  const mumbaiSea = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 15),
    new THREE.MeshStandardMaterial({
      color: 0x2a9df4,
      roughness: 0.22,
      metalness: 0.28,
    })
  );
  mumbaiSea.rotation.x = -Math.PI / 2;
  mumbaiSea.position.set(-53, 0.02, 13.5);
  group.add(mumbaiSea);

  // Stylized CSMT Heritage Station Pavilion
  const csmt = new THREE.Group();
  csmt.position.set(-59, 0, -5.5);
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xe6b88a, roughness: 0.75 });
  const domeMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.55 });
  const hall = new THREE.Mesh(new THREE.BoxGeometry(10.5, 4.4, 4.5), stoneMat);
  hall.position.y = 2.2;
  hall.castShadow = true;
  csmt.add(hall);
  const centralDome = new THREE.Mesh(
    new THREE.SphereGeometry(2.1, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55),
    domeMat
  );
  centralDome.position.y = 4.3;
  csmt.add(centralDome);
  [-3.8, 3.8].forEach((tx) => {
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.75, 5.4, 12), stoneMat);
    turret.position.set(tx, 2.7, 1.8);
    csmt.add(turret);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.8, 12), domeMat);
    spire.position.set(tx, 6.2, 1.8);
    csmt.add(spire);
  });
  group.add(csmt);

  // Mumbai Coastal Palms
  [
    [-64, 9.2, 1.1],
    [-55, 8.8, 1.2],
    [-46, 8.5, 1.0],
    [-40, -9.2, 1.15],
  ].forEach(([x, z, s]) => {
    const p = createStylizedTree('palm', s);
    p.position.set(x, 0, z);
    group.add(p);
  });

  // --- ZONE 2: NIGHT EXPRESS (Rolling Hills, Cottages, Fireflies & Starry Dome) ---
  const hillMatNight = new THREE.MeshStandardMaterial({ color: 0x264653, roughness: 0.9 });
  [
    [-26, -16, 8.5, 5.5],
    [-12, -15, 7.2, 4.6],
    [-20, 12, 6.4, 3.8],
    [-4, 15, 7.0, 4.2],
  ].forEach(([x, z, r, h]) => {
    const hill = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), hillMatNight);
    hill.position.set(x, h * 0.5 - 0.3, z);
    group.add(hill);
  });

  // Cozy glowing rural cottages along the night route
  [
    [-25, -2.5],
    [-16, 7.5],
    [-8, -5.5],
  ].forEach(([cx, cz]) => {
    const cottage = new THREE.Group();
    cottage.position.set(cx, 0, cz);
    const wall = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 1.2, 1.5),
      new THREE.MeshStandardMaterial({ color: 0xe2d5c3, roughness: 0.85 })
    );
    wall.position.y = 0.6;
    cottage.add(wall);
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(1.45, 0.9, 4),
      new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.8 })
    );
    roof.position.y = 1.65;
    roof.rotation.y = Math.PI / 4;
    cottage.add(roof);
    const litWin = new THREE.Mesh(
      new THREE.PlaneGeometry(0.45, 0.45),
      new THREE.MeshBasicMaterial({ color: 0xffdf73 })
    );
    litWin.position.set(0, 0.65, 0.76);
    cottage.add(litWin);
    group.add(cottage);
  });

  // Starfield canopy (fades in smoothly during the Night Express leg!)
  const starCount = 340;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starPos[i * 3] = (Math.random() - 0.5) * 180;
    starPos[i * 3 + 1] = 14 + Math.random() * 34;
    starPos[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({
    color: 0xfff8dc,
    size: 0.45,
    transparent: true,
    opacity: 0.15,
  });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  // Night fireflies swirling along central tracks
  const ffCount = 120;
  const ffPos = new Float32Array(ffCount * 3);
  for (let i = 0; i < ffCount; i++) {
    ffPos[i * 3] = -36 + Math.random() * 42;
    ffPos[i * 3 + 1] = 0.8 + Math.random() * 4.5;
    ffPos[i * 3 + 2] = -12 + Math.random() * 24;
  }
  const ffGeo = new THREE.BufferGeometry();
  ffGeo.setAttribute('position', new THREE.BufferAttribute(ffPos, 3));
  const fireflies = new THREE.Points(
    ffGeo,
    new THREE.PointsMaterial({ color: 0xfde047, size: 0.24, transparent: true, opacity: 0.85 })
  );
  group.add(fireflies);

  // --- ZONE 3: KOLKATA (Hooghly River + 3D Cantilever Howrah Bridge + Yellow Taxis!) ---
  const kolkataPoint = trackCurve.getPointAt(0.64);
  const kolkataTan = trackCurve.getTangentAt(0.64).normalize();
  const kolkataBridgeRotY = Math.atan2(-kolkataTan.z, kolkataTan.x);

  const riverPivot = new THREE.Group();
  riverPivot.position.set(kolkataPoint.x, 0.03, kolkataPoint.z);
  riverPivot.rotation.y = kolkataBridgeRotY;
  const hooghlyRiver = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 46),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.2,
      metalness: 0.35,
    })
  );
  hooghlyRiver.rotation.x = -Math.PI / 2;
  riverPivot.add(hooghlyRiver);
  group.add(riverPivot);

  const howrahBridge = createHowrahBridge();
  howrahBridge.position.set(kolkataPoint.x, 0.15, kolkataPoint.z);
  howrahBridge.rotation.y = kolkataBridgeRotY;
  group.add(howrahBridge);

  // Iconic Kolkata Yellow Ambassador Taxis parked near the bridge embankment!
  [
    [kolkataPoint.x - 10.5, kolkataPoint.z + 5.8, 0.35],
    [kolkataPoint.x + 10.2, kolkataPoint.z - 6.2, -0.4],
  ].forEach(([tx, tz, rot]) => {
    const taxi = createYellowTaxi();
    taxi.position.set(tx, 0, tz);
    taxi.rotation.y = rot;
    group.add(taxi);
  });

  // --- ZONE 4: ASSAM (Lush Terraced Tea Gardens, Misty Mountains & Welcome Arch!) ---
  const teaColors = [0x15803d, 0x16a34a, 0x22c55e, 0x4ade80];
  [
    [45, -13, 9.5, 4.2],
    [56, -15, 11.5, 6.2],
    [66, -12, 9.0, 5.1],
    [48, 12, 8.2, 3.8],
    [60, 14, 10.2, 5.4],
  ].forEach(([x, z, r, h], idx) => {
    // Terraced miniature hill mound
    for (let tier = 0; tier < 3; tier++) {
      const mound = new THREE.Mesh(
        new THREE.CylinderGeometry(r * (0.45 - tier * 0.11), r * (0.65 - tier * 0.14), h * 0.38, 18),
        new THREE.MeshStandardMaterial({
          color: teaColors[(idx + tier) % teaColors.length],
          roughness: 0.82,
        })
      );
      mound.position.set(x, tier * h * 0.34 + h * 0.16, z);
      mound.castShadow = true;
      group.add(mound);
    }
  });

  // Pine trees & emerald tea bushes across Assam
  [
    [40, -9, 1.1],
    [46, 5.5, 1.0],
    [53, -11, 1.3],
    [58, 7.5, 1.2],
    [64, -8.5, 1.25],
    [66, 7.2, 1.1],
  ].forEach(([x, z, s]) => {
    const pine = createStylizedTree('pine', s);
    pine.position.set(x, 0, z);
    group.add(pine);
  });

  // Grand Welcome to Assam Bamboo & Gold Arch straddling the final stretch!
  const archPt = trackCurve.getPointAt(0.9);
  const archTan = trackCurve.getTangentAt(0.9);
  const assamArch = new THREE.Group();
  assamArch.position.set(archPt.x, 0, archPt.z);
  assamArch.lookAt(archPt.x + archTan.x, 0, archPt.z + archTan.z);

  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xb47b3c, roughness: 0.72 });
  [-2.6, 2.6].forEach((px) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 4.8, 10), bambooMat);
    pillar.position.set(px, 2.4, 0);
    assamArch.add(pillar);
  });
  const archBannerTex = createSignboardTexture(
    'WELCOME TO ASSAM',
    'GO SIDDHI! NATIONALS GOLD!',
    '#facc15',
    '#064e3b'
  );
  const archBanner = new THREE.Mesh(
    new THREE.BoxGeometry(6.0, 1.75, 0.24),
    [
      bambooMat,
      bambooMat,
      bambooMat,
      bambooMat,
      new THREE.MeshStandardMaterial({ map: archBannerTex, roughness: 0.35 }),
      new THREE.MeshStandardMaterial({ map: archBannerTex, roughness: 0.35 }),
    ]
  );
  archBanner.position.set(0, 4.5, 0);
  assamArch.add(archBanner);
  group.add(assamArch);

  // Floating 3D Milestone Quote Signboards positioned beside each journey stop!
  JOURNEY_CONFIG.trainStops.forEach((stop, idx) => {
    const pt = trackCurve.getPointAt(stop.t);
    const tan = trackCurve.getTangentAt(stop.t).normalize();
    const right = new THREE.Vector3().crossVectors(tan, up).normalize();
    const side = idx % 2 === 0 ? -1 : 1;
    const sign = createQuoteSignboard(stop.signboardTitle, stop.signboardQuote, 1.05, '#fbbf24');
    sign.position.copy(pt).addScaledVector(right, side * 5.4);
    sign.position.y = 0;
    sign.lookAt(pt.x, 2.4, pt.z);
    group.add(sign);
  });

  // Soft decorative clouds overhead
  const clouds = [];
  for (let i = 0; i < 8; i++) {
    const c = createStylizedCloud(1.5 + (i % 3) * 0.4, 0xffffff);
    c.position.set(-58 + i * 17, 13 + (i % 2) * 2.5, (i % 2 === 0 ? -12 : 13));
    group.add(c);
    clouds.push(c);
  }

  // --- THE 3D INDIAN RAILWAYS EXPRESS TRAIN (Locomotive + 4 Coaches) ---
  const loco = createLocomotive();
  group.add(loco.group);

  const coachLabels = [
    'MUMBAI • KOLKATA • ASSAM',
    'PASSENGER: SIDDHI • GOLD 10X',
    'NATIONAL ARCHERY EXPRESS',
    'AIM STEADY • WIN GOLD!',
  ];
  const coaches = coachLabels.map((lbl) => {
    const c = createCoach(lbl);
    group.add(c.group);
    return c;
  });

  // Train sparkle trail puffs
  const puffCount = 24;
  const puffs = [];
  const puffGeo = new THREE.SphereGeometry(0.24, 10, 10);
  for (let i = 0; i < puffCount; i++) {
    const m = new THREE.Mesh(
      puffGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffe8a3,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      })
    );
    group.add(m);
    puffs.push({ mesh: m, age: i / puffCount, origin: new THREE.Vector3() });
  }

  // Dynamic atmosphere keyframes interpolated cleanly by progress t
  const keyframes = [
    {
      t: 0.0,
      skyTop: new THREE.Color('#ff8e53'),
      skyBottom: new THREE.Color('#ffe5b4'),
      fog: new THREE.Color('#f7c694'),
      sunColor: new THREE.Color('#ffd699'),
      sunIntensity: 2.1,
      ambientColor: new THREE.Color('#ffe6c4'),
      ambientIntensity: 0.95,
      nightFactor: 0.0,
    },
    {
      t: 0.38,
      skyTop: new THREE.Color('#090f2b'),
      skyBottom: new THREE.Color('#1d2b5c'),
      fog: new THREE.Color('#141e42'),
      sunColor: new THREE.Color('#93c5fd'),
      sunIntensity: 0.72,
      ambientColor: new THREE.Color('#6474b8'),
      ambientIntensity: 0.65,
      nightFactor: 1.0,
    },
    {
      t: 0.66,
      skyTop: new THREE.Color('#d9687b'),
      skyBottom: new THREE.Color('#ffd8a8'),
      fog: new THREE.Color('#eab09e'),
      sunColor: new THREE.Color('#ffbd7a'),
      sunIntensity: 1.85,
      ambientColor: new THREE.Color('#ffd7ba'),
      ambientIntensity: 0.92,
      nightFactor: 0.15,
    },
    {
      t: 0.92,
      skyTop: new THREE.Color('#3b9ae1'),
      skyBottom: new THREE.Color('#d9f9e6'),
      fog: new THREE.Color('#b6e5d8'),
      sunColor: new THREE.Color('#fff5d6'),
      sunIntensity: 2.25,
      ambientColor: new THREE.Color('#dff7eb'),
      ambientIntensity: 1.05,
      nightFactor: 0.0,
    },
  ];

  const liveAtmosphere = {
    skyTop: keyframes[0].skyTop.clone(),
    skyBottom: keyframes[0].skyBottom.clone(),
    fogColor: keyframes[0].fog.clone(),
    sunColor: keyframes[0].sunColor.clone(),
    sunIntensity: 2.1,
    sunPos: new THREE.Vector3(10, 22, 16),
    ambientColor: keyframes[0].ambientColor.clone(),
    ambientIntensity: 0.95,
  };

  let progress = 0.06;
  let playing = true;
  let speedMultiplier = 1;
  let cameraMode = 'follow'; // 'follow' | 'overview'
  let activeStopIndex = 0;
  let reachedEndNotified = false;
  let wheelSpin = 0;

  function sampleAtmosphere(t) {
    let a = keyframes[0];
    let b = keyframes[keyframes.length - 1];
    for (let i = 0; i < keyframes.length - 1; i++) {
      if (t >= keyframes[i].t && t <= keyframes[i + 1].t) {
        a = keyframes[i];
        b = keyframes[i + 1];
        break;
      }
    }
    const span = Math.max(0.0001, b.t - a.t);
    const f = THREE.MathUtils.clamp((t - a.t) / span, 0, 1);

    liveAtmosphere.skyTop.lerpColors(a.skyTop, b.skyTop, f);
    liveAtmosphere.skyBottom.lerpColors(a.skyBottom, b.skyBottom, f);
    liveAtmosphere.fogColor.lerpColors(a.fog, b.fog, f);
    liveAtmosphere.sunColor.lerpColors(a.sunColor, b.sunColor, f);
    liveAtmosphere.ambientColor.lerpColors(a.ambientColor, b.ambientColor, f);
    liveAtmosphere.sunIntensity = THREE.MathUtils.lerp(a.sunIntensity, b.sunIntensity, f);
    liveAtmosphere.ambientIntensity = THREE.MathUtils.lerp(a.ambientIntensity, b.ambientIntensity, f);

    const night = THREE.MathUtils.lerp(a.nightFactor, b.nightFactor, f);
    starMat.opacity = 0.08 + night * 0.85;
    loco.beamMat.opacity = 0.06 + night * 0.24;
    loco.headLight.intensity = 1.6 + night * 5.2;
    coaches.forEach((c) => {
      c.sideMat.emissiveIntensity = 0.16 + night * 0.72;
    });
  }

  function positionTrainAt(t, elapsed) {
    const coachSpacing = 0.0325;
    const locoU = THREE.MathUtils.clamp(t, 0.02, 0.985);
    const locoPos = trackCurve.getPointAt(locoU);
    const locoTan = trackCurve.getTangentAt(locoU);

    loco.group.position.set(
      locoPos.x,
      locoPos.y + Math.sin(elapsed * 14) * 0.025,
      locoPos.z
    );
    loco.group.lookAt(locoPos.x + locoTan.x, locoPos.y + locoTan.y, locoPos.z + locoTan.z);

    coaches.forEach((coach, idx) => {
      const cu = THREE.MathUtils.clamp(locoU - (idx + 1) * coachSpacing, 0.002, 0.98);
      const cPos = trackCurve.getPointAt(cu);
      const cTan = trackCurve.getTangentAt(cu);
      coach.group.position.set(
        cPos.x,
        cPos.y + Math.sin(elapsed * 14 - idx * 1.1) * 0.02,
        cPos.z
      );
      coach.group.lookAt(cPos.x + cTan.x, cPos.y + cTan.y, cPos.z + cTan.z);
    });

    return { locoPos, locoTan };
  }

  function detectStop(t) {
    const stops = JOURNEY_CONFIG.trainStops;
    let best = 0;
    let bestDist = Infinity;
    stops.forEach((s, i) => {
      const d = Math.abs(t - s.t);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    if (best !== activeStopIndex) {
      activeStopIndex = best;
      callbacks.onStopChanged?.(stops[best], best);
    }
  }

  function setProgress(newT) {
    progress = THREE.MathUtils.clamp(newT, 0.04, 0.975);
    detectStop(progress);
    sampleAtmosphere(progress);
    callbacks.onProgress?.(progress);
  }

  function jumpToStop(stopIndex) {
    const stop = JOURNEY_CONFIG.trainStops[stopIndex];
    if (!stop) return;
    setProgress(stop.t);
    soundEngine.playClick();
  }

  function setPlaying(val) {
    playing = val;
    if (playing) soundEngine.startTrainLoop();
    else soundEngine.stopTrainLoop();
  }

  function togglePlay() {
    setPlaying(!playing);
    return playing;
  }

  function toggleCameraMode() {
    cameraMode = cameraMode === 'follow' ? 'overview' : 'follow';
    return cameraMode;
  }

  function blowHorn() {
    soundEngine.playTrainHorn();
  }

  function onEnter() {
    progress = 0.05;
    activeStopIndex = -1;
    reachedEndNotified = false;
    playing = true;
    cameraMode = 'follow';
    detectStop(progress);
    sampleAtmosphere(progress);
    soundEngine.playTrainHorn();
    soundEngine.startTrainLoop();
  }

  function onExit() {
    soundEngine.stopTrainLoop();
  }

  function getFollowCameraGoal() {
    const pt = trackCurve.getPointAt(THREE.MathUtils.clamp(progress, 0.02, 0.985));
    if (cameraMode === 'overview') {
      return {
        position: new THREE.Vector3(pt.x * 0.4, 34, 48),
        target: new THREE.Vector3(pt.x * 0.55, 1.0, 0),
      };
    }
    return {
      position: new THREE.Vector3(pt.x - 10.5, 9.2, pt.z + 17.5),
      target: new THREE.Vector3(pt.x + 2.5, 1.5, pt.z),
    };
  }

  function update(dt, elapsed) {
    if (playing) {
      // Smooth ~15-second cinematic train journey from Mumbai -> Kolkata -> Assam!
      const rate = 0.061 * speedMultiplier;
      progress = Math.min(0.975, progress + dt * rate);
      wheelSpin += dt * 13 * speedMultiplier;
      detectStop(progress);
      callbacks.onProgress?.(progress);

      if (progress >= 0.965 && !reachedEndNotified) {
        reachedEndNotified = true;
        playing = false;
        soundEngine.stopTrainLoop();
        soundEngine.playTrainHorn();
        callbacks.onArrivedAssam?.();
      }
    }

    sampleAtmosphere(progress);
    const { locoPos } = positionTrainAt(progress, elapsed);

    // Rotate train wheels
    loco.wheels.forEach((w) => (w.rotation.x = wheelSpin));
    coaches.forEach((c) => c.wheels.forEach((w) => (w.rotation.x = wheelSpin)));

    // Gentle golden sparkle trail behind locomotive
    puffs.forEach((p, idx) => {
      p.age += dt * (playing ? 0.95 : 0.25);
      if (p.age >= 1) {
        p.age = 0;
        p.origin.copy(locoPos).add(new THREE.Vector3(0, 2.25, 0));
      }
      p.mesh.position.set(
        p.origin.x - p.age * 2.2,
        p.origin.y + p.age * 1.9 + Math.sin(elapsed * 3 + idx) * 0.15,
        p.origin.z + Math.cos(elapsed * 2 + idx) * 0.25
      );
      const s = Math.sin(p.age * Math.PI);
      p.mesh.scale.setScalar(0.35 + s * 1.15);
      p.mesh.material.opacity = s * 0.42;
    });

    clouds.forEach((c, idx) => {
      c.position.x += Math.sin(elapsed * 0.08 + idx) * dt * 0.14;
    });
    fireflies.position.y = Math.sin(elapsed * 1.4) * 0.35;
  }

  // Initial placement
  positionTrainAt(progress, 0);
  sampleAtmosphere(progress);

  return {
    group,
    atmosphere: liveAtmosphere,
    get cameraPreset() {
      return getFollowCameraGoal();
    },
    get progress() {
      return progress;
    },
    get playing() {
      return playing;
    },
    get cameraMode() {
      return cameraMode;
    },
    setProgress,
    jumpToStop,
    setPlaying,
    togglePlay,
    toggleCameraMode,
    blowHorn,
    onEnter,
    onExit,
    update,
  };
}
