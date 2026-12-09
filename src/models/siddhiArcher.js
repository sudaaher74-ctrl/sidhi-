import * as THREE from 'three';
import { createJerseyTexture } from '../utils/textures.js';

/**
 * Creates a standalone 3D carbon competition arrow matching Siddhi's real arrows!
 * Purple & crimson spin-wing vanes with bright orange nock (from her bullseye photo).
 * Oriented pointing along +Z (nock at z = 0, steel point at z = length).
 */
export function createArrowMesh(length = 0.92, vaneColor = 0x7c3aed) {
  const arrow = new THREE.Group();

  const shaftMat = new THREE.MeshStandardMaterial({
    color: 0x161922,
    roughness: 0.3,
    metalness: 0.48,
  });
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.008, 0.008, length, 8),
    shaftMat
  );
  shaft.rotation.x = Math.PI / 2;
  shaft.position.z = length * 0.5;
  shaft.castShadow = true;
  arrow.add(shaft);

  // Metallic bullet point
  const tip = new THREE.Mesh(
    new THREE.ConeGeometry(0.015, 0.065, 10),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.2, metalness: 0.9 })
  );
  tip.rotation.x = Math.PI / 2;
  tip.position.z = length + 0.03;
  arrow.add(tip);

  // Bright orange nock (matching Siddhi's photo!)
  const nock = new THREE.Mesh(
    new THREE.CylinderGeometry(0.011, 0.0095, 0.032, 8),
    new THREE.MeshStandardMaterial({
      color: 0xff5a1f,
      emissive: 0xea580c,
      emissiveIntensity: 0.25,
      roughness: 0.28,
    })
  );
  nock.rotation.x = Math.PI / 2;
  nock.position.z = 0.014;
  arrow.add(nock);

  // 3 purple & orange-red fletching vanes
  const vaneGeo = new THREE.BoxGeometry(0.004, 0.038, 0.115);
  const vaneMat1 = new THREE.MeshStandardMaterial({ color: vaneColor, roughness: 0.38 });
  const vaneMat2 = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.38 });
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const vane = new THREE.Mesh(vaneGeo, i === 0 ? vaneMat2 : vaneMat1);
    vane.position.set(Math.sin(angle) * 0.022, Math.cos(angle) * 0.022, 0.095);
    vane.rotation.z = -angle;
    arrow.add(vane);
  }

  return arrow;
}

/**
 * Builds Siddhi's signature Competition White Compound Bow (inspired by her sunset photo!)
 * Features machined white skeletal riser, split white limbs, twin rotating black cams,
 * dynamic bowstring & harness cables, illuminated scope sight, and carbon stabilizers.
 *
 * Local coordinates:
 *   Grip is at (0, 0, 0).
 *   Bow faces +Z (stabilizer points +Z, string sits behind grip at -Z).
 */
export function createOlympicRecurveBow() {
  const bow = new THREE.Group();

  const whiteRiserMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.26,
    metalness: 0.35,
  });
  const blackCamMat = new THREE.MeshStandardMaterial({
    color: 0x11141c,
    roughness: 0.3,
    metalness: 0.72,
  });
  const goldAccentMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.25,
    metalness: 0.85,
  });
  const carbonMat = new THREE.MeshStandardMaterial({
    color: 0x1b202c,
    roughness: 0.35,
    metalness: 0.45,
  });

  // Ergonomic black grip
  const grip = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.12, 8, 12), blackCamMat);
  bow.add(grip);

  // Machined White Riser with open-truss aesthetic
  const riserSpine = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.78, 0.044), whiteRiserMat);
  riserSpine.position.set(0.004, 0, 0.028);
  riserSpine.castShadow = true;
  bow.add(riserSpine);

  // Forward strut bridges creating the competition skeletal look
  [0.24, -0.24].forEach((yPos) => {
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.26, 0.028), whiteRiserMat);
    strut.position.set(0.004, yPos, 0.072);
    strut.rotation.x = yPos > 0 ? 0.14 : -0.14;
    strut.castShadow = true;
    bow.add(strut);
  });

  // Limb pocket mounts
  const makeCamAssembly = (sign) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, sign * 0.39, 0.032);

    // Split parallel white limbs
    [-0.018, 0.018].forEach((xOff) => {
      const limb = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.36, 0.036), whiteRiserMat);
      limb.position.set(xOff, sign * 0.16, -0.075);
      limb.rotation.x = sign * -0.44;
      limb.castShadow = true;
      pivot.add(limb);
    });

    // Limb pocket cap
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.056, 0.068, 0.068), blackCamMat);
    pivot.add(pocket);

    // Spoked Black Compound Pulley Cam (rotates when bow draws!)
    const camGroup = new THREE.Group();
    camGroup.position.set(0, sign * 0.32, -0.155);

    const camOuter = new THREE.Mesh(
      new THREE.TorusGeometry(0.088, 0.012, 8, 20),
      blackCamMat
    );
    camOuter.rotation.y = Math.PI / 2;
    camOuter.scale.set(1.0, 1.14, 1.0);
    camGroup.add(camOuter);

    // Cam inner hub & spokes
    const hub = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, 0.032, 12),
      goldAccentMat
    );
    hub.rotation.z = Math.PI / 2;
    camGroup.add(hub);

    for (let s = 0; s < 3; s++) {
      const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.155, 0.014), blackCamMat);
      spoke.rotation.x = (s * Math.PI) / 3;
      camGroup.add(spoke);
    }

    pivot.add(camGroup);
    return { pivot, camGroup };
  };

  const upperAssembly = makeCamAssembly(1);
  const lowerAssembly = makeCamAssembly(-1);
  bow.add(upperAssembly.pivot, lowerAssembly.pivot);

  // Front Carbon Stabilizer (+Z) with golden damper tip
  const longRod = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 10), carbonMat);
  longRod.rotation.x = Math.PI / 2;
  longRod.position.set(0, -0.11, 0.32);
  longRod.castShadow = true;
  bow.add(longRod);

  const frontDamper = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.055, 12),
    goldAccentMat
  );
  frontDamper.rotation.x = Math.PI / 2;
  frontDamper.position.set(0, -0.11, 0.61);
  bow.add(frontDamper);

  // Rear side balance stabilizer
  const sideRodGroup = new THREE.Group();
  sideRodGroup.position.set(0, -0.11, 0.06);
  sideRodGroup.rotation.y = 0.55;
  sideRodGroup.rotation.x = 0.14;
  const sideRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.28, 8), carbonMat);
  sideRod.rotation.x = Math.PI / 2;
  sideRod.position.z = -0.14;
  sideRodGroup.add(sideRod);
  const sideWt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 0.038, 10),
    goldAccentMat
  );
  sideWt.rotation.x = Math.PI / 2;
  sideWt.position.z = -0.29;
  sideRodGroup.add(sideWt);
  bow.add(sideRodGroup);

  // Competition Scope Sight on extension bracket
  const sightArm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.018, 0.2), blackCamMat);
  sightArm.position.set(-0.025, 0.14, 0.12);
  bow.add(sightArm);

  const sightScope = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.028, 0.055, 16, 1, true),
    blackCamMat
  );
  sightScope.rotation.x = Math.PI / 2;
  sightScope.position.set(-0.025, 0.14, 0.22);
  bow.add(sightScope);

  const sightPin = new THREE.Mesh(
    new THREE.SphereGeometry(0.006, 8, 8),
    new THREE.MeshStandardMaterial({
      color: 0x38f9d7,
      emissive: 0x10b981,
      emissiveIntensity: 1.6,
    })
  );
  sightPin.position.set(-0.025, 0.14, 0.22);
  bow.add(sightPin);

  // Dynamic Bowstring (upper cam -> nock point -> lower cam)
  const stringGeo = new THREE.BufferGeometry();
  const stringPositions = new Float32Array([
    0, 0.72, -0.2,
    0, 0.02, -0.2,
    0, -0.72, -0.2,
  ]);
  stringGeo.setAttribute('position', new THREE.BufferAttribute(stringPositions, 3));
  const bowString = new THREE.Line(
    stringGeo,
    new THREE.LineBasicMaterial({ color: 0xf8fafc, linewidth: 2 })
  );
  bow.add(bowString);

  // Secondary Compound Bus Cable (gives authentic double-string compound silhouette!)
  const cableGeo = new THREE.BufferGeometry();
  cableGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(
      new Float32Array([
        0.024, 0.71, -0.14,
        0.032, 0, -0.11,
        0.024, -0.71, -0.14,
      ]),
      3
    )
  );
  const busCable = new THREE.Line(
    cableGeo,
    new THREE.LineBasicMaterial({ color: 0x475569 })
  );
  bow.add(busCable);

  // Knocked purple-fletched competition arrow
  const knockedArrow = createArrowMesh(0.92, 0x7c3aed);
  knockedArrow.position.set(-0.018, 0.03, -0.2);
  bow.add(knockedArrow);

  function setDraw(amount = 0, showArrow = true) {
    const d = THREE.MathUtils.clamp(amount, 0, 1);
    const flex = d * 0.12;
    upperAssembly.pivot.rotation.x = -flex;
    lowerAssembly.pivot.rotation.x = flex;
    // Rotate both black pulley cams smoothly during draw!
    upperAssembly.camGroup.rotation.x = -d * 1.45;
    lowerAssembly.camGroup.rotation.x = d * 1.45;

    const tipZ = -0.2 - d * 0.06;
    const tipY = 0.72 - d * 0.03;
    const pullZ = -0.2 - d * 0.54;

    const pos = stringGeo.attributes.position;
    pos.setXYZ(0, 0, tipY, tipZ);
    pos.setXYZ(1, 0, 0.03, pullZ);
    pos.setXYZ(2, 0, -tipY, tipZ);
    pos.needsUpdate = true;

    knockedArrow.visible = showArrow;
    knockedArrow.position.set(-0.018, 0.03, pullZ);
  }

  setDraw(0, false);

  return {
    group: bow,
    setDraw,
    knockedArrow,
  };
}

/**
 * Custom Stylized Pixar-style 3D Archer Character modeled after Siddhi's real photos!
 * Features:
 *   - Authentic Black, Crimson Red & White athletic tournament jersey ("SIDDHI 10" on back)
 *   - Black compression arm sleeves on both forearms & black athletic track pants
 *   - Long sculpted dark braided ponytail with golden hair tie & soft face-framing hair wisps
 *   - Warm joyful Pixar expression, expressive eyes, rosy cheeks
 *   - White competition compound bow with rotating black cams & purple/orange arrows
 *   - Optional Gold Medal on a tricolor Indian ribbon (lights up during victory celebration!)
 */
export function createSiddhiArcher() {
  const root = new THREE.Group();
  root.name = 'SiddhiArcher';

  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xe8b58e,
    roughness: 0.56,
    metalness: 0.02,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x2b1d17,
    roughness: 0.45,
    metalness: 0.1,
  });
  const sleeveBlackMat = new THREE.MeshStandardMaterial({
    color: 0x141720,
    roughness: 0.58,
    metalness: 0.05,
  });
  const redAccentMat = new THREE.MeshStandardMaterial({
    color: 0xe11d2f,
    roughness: 0.48,
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.24,
    metalness: 0.8,
  });
  const whiteMat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.45,
  });
  const jerseyMat = new THREE.MeshStandardMaterial({
    map: createJerseyTexture(),
    roughness: 0.52,
    metalness: 0.04,
  });

  // Soft contact shadow disk
  const shadowDisk = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 24),
    new THREE.MeshBasicMaterial({
      color: 0x091020,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    })
  );
  shadowDisk.rotation.x = -Math.PI / 2;
  shadowDisk.position.y = 0.012;
  root.add(shadowDisk);

  // Pelvis / Hips root
  const hips = new THREE.Group();
  hips.position.y = 0.84;
  root.add(hips);

  const pelvisMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.165, 0.185, 0.22, 18),
    sleeveBlackMat
  );
  pelvisMesh.position.y = 0.02;
  pelvisMesh.castShadow = true;
  hips.add(pelvisMesh);

  // Sleek red & gold athletic waist accent
  const waistBand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.172, 0.172, 0.036, 18),
    redAccentMat
  );
  waistBand.position.y = 0.12;
  hips.add(waistBand);

  // --- LEGS (Black athletic track pants matching her tournament look!) ---
  function makeLeg(side) {
    const hipPivot = new THREE.Group();
    hipPivot.position.set(side * 0.115, -0.05, 0);

    const thigh = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.074, 0.26, 8, 14),
      sleeveBlackMat
    );
    thigh.position.y = -0.19;
    thigh.castShadow = true;
    hipPivot.add(thigh);

    // Subtle white athletic stripe on outer leg
    const legStripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.014, 0.28, 0.022),
      whiteMat
    );
    legStripe.position.set(side * 0.072, -0.19, 0);
    hipPivot.add(legStripe);

    const kneePivot = new THREE.Group();
    kneePivot.position.y = -0.37;
    hipPivot.add(kneePivot);

    const calf = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.06, 0.26, 8, 14),
      sleeveBlackMat
    );
    calf.position.y = -0.16;
    calf.castShadow = true;
    kneePivot.add(calf);

    // Athletic sneakers (black/white/red trim)
    const shoe = new THREE.Group();
    shoe.position.set(0, -0.36, 0.035);

    const shoeUpper = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.058, 0.11, 8, 12),
      sleeveBlackMat
    );
    shoeUpper.rotation.x = Math.PI / 2;
    shoeUpper.scale.set(1.05, 1, 0.85);
    shoeUpper.castShadow = true;
    shoe.add(shoeUpper);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.036, 0.23), whiteMat);
    sole.position.y = -0.035;
    shoe.add(sole);

    const redTrim = new THREE.Mesh(new THREE.BoxGeometry(0.128, 0.018, 0.13), redAccentMat);
    redTrim.position.set(0, -0.01, -0.01);
    shoe.add(redTrim);

    kneePivot.add(shoe);
    return { hipPivot, kneePivot };
  }

  const leftLeg = makeLeg(1);
  const rightLeg = makeLeg(-1);
  hips.add(leftLeg.hipPivot, rightLeg.hipPivot);

  // --- HIP QUIVER (stocked with Siddhi's purple & orange fletched arrows!) ---
  const quiverGroup = new THREE.Group();
  quiverGroup.position.set(-0.21, 0.02, -0.02);
  quiverGroup.rotation.set(0.45, 0.12, -0.22);

  const quiverBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.062, 0.045, 0.44, 14),
    sleeveBlackMat
  );
  quiverBody.position.y = -0.18;
  quiverBody.castShadow = true;
  quiverGroup.add(quiverBody);

  const quiverRim = new THREE.Mesh(
    new THREE.TorusGeometry(0.062, 0.012, 8, 16),
    redAccentMat
  );
  quiverRim.rotation.x = Math.PI / 2;
  quiverRim.position.y = 0.04;
  quiverGroup.add(quiverRim);

  const qArrowColors = [0x7c3aed, 0x9333ea, 0x7c3aed, 0xa855f7, 0x7c3aed];
  qArrowColors.forEach((col, i) => {
    const qa = createArrowMesh(0.46, col);
    qa.rotation.x = Math.PI / 2;
    const angle = (i / qArrowColors.length) * Math.PI * 2;
    qa.position.set(Math.cos(angle) * 0.024, 0.18, Math.sin(angle) * 0.024);
    quiverGroup.add(qa);
  });
  hips.add(quiverGroup);

  // --- UPPER BODY / TORSO ---
  const torso = new THREE.Group();
  torso.position.y = 0.14;
  hips.add(torso);

  // Main jersey cylinder rotated +PI/2 so u=0.25 is BACK ("SIDDHI 10") and u=0.75 is FRONT
  const torsoMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.155, 0.48, 24),
    jerseyMat
  );
  torsoMesh.position.y = 0.24;
  torsoMesh.rotation.y = Math.PI / 2;
  torsoMesh.scale.set(1.0, 1.0, 0.84);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torso.add(torsoMesh);

  // Polo collar
  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(0.112, 0.024, 10, 20),
    redAccentMat
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.475;
  torso.add(collar);

  const neck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.07, 0.11, 14),
    skinMat
  );
  neck.position.y = 0.52;
  torso.add(neck);

  // Victory Gold Medal on Tricolor Ribbon (shown on celebration or podium!)
  const victoryMedal = new THREE.Group();
  const ribbonLeft = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, 0.26, 0.012),
    new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.5 })
  );
  ribbonLeft.position.set(-0.048, 0.36, 0.155);
  ribbonLeft.rotation.z = -0.34;
  victoryMedal.add(ribbonLeft);

  const ribbonRight = new THREE.Mesh(
    new THREE.BoxGeometry(0.028, 0.26, 0.012),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 })
  );
  ribbonRight.position.set(0.048, 0.36, 0.155);
  ribbonRight.rotation.z = 0.34;
  victoryMedal.add(ribbonRight);

  const medalDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.056, 0.056, 0.016, 20),
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xd97706,
      emissiveIntensity: 0.35,
      roughness: 0.18,
      metalness: 0.92,
    })
  );
  medalDisc.rotation.x = Math.PI / 2;
  medalDisc.position.set(0, 0.23, 0.175);
  victoryMedal.add(medalDisc);
  victoryMedal.visible = false;
  torso.add(victoryMedal);

  // --- HEAD + EXPRESSIVE PIXAR FACE + SCULPTED BRAIDED HAIR ---
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.72;
  torso.add(headGroup);

  const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.222, 24, 24), skinMat);
  headMesh.scale.set(0.95, 1.03, 0.96);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  // Ears + tiny golden stud earrings (matching Photo 3!)
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), skinMat);
    ear.position.set(side * 0.208, -0.01, -0.01);
    ear.scale.set(0.55, 1, 0.75);
    headGroup.add(ear);

    const stud = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), goldMat);
    stud.position.set(side * 0.214, -0.042, 0.008);
    headGroup.add(stud);
  });

  // Soft rosy Pixar cheeks
  const blushMat = new THREE.MeshBasicMaterial({
    color: 0xf47280,
    transparent: true,
    opacity: 0.3,
  });
  [-1, 1].forEach((side) => {
    const cheek = new THREE.Mesh(new THREE.CircleGeometry(0.04, 14), blushMat);
    cheek.position.set(side * 0.118, -0.048, 0.184);
    cheek.rotation.y = side * 0.48;
    headGroup.add(cheek);
  });

  // Expressive dark eyes with bright catchlights
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x221510, roughness: 0.1 });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const eyebrows = [];

  [-1, 1].forEach((side) => {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * 0.08, 0.018, 0.188);
    eyeGroup.rotation.y = side * 0.24;

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.039, 14, 14), eyeWhiteMat);
    sclera.scale.set(1, 1.1, 0.55);
    eyeGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.027, 12, 12), irisMat);
    iris.position.set(0, -0.002, 0.015);
    iris.scale.set(1, 1.08, 0.55);
    eyeGroup.add(iris);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 8), catchlightMat);
    shine.position.set(0.01, 0.011, 0.029);
    eyeGroup.add(shine);

    headGroup.add(eyeGroup);

    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.009, 0.056, 6, 8), hairMat);
    brow.rotation.z = Math.PI / 2 - side * 0.12;
    brow.position.set(side * 0.08, 0.08, 0.193);
    headGroup.add(brow);
    eyebrows.push(brow);
  });

  // Cute nose & bright joyful smile
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 10), skinMat);
  nose.position.set(0, -0.024, 0.215);
  nose.scale.set(0.88, 0.82, 1.08);
  headGroup.add(nose);

  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.06, -0.072, 0.188),
    new THREE.Vector3(0, -0.098, 0.205),
    new THREE.Vector3(0.06, -0.072, 0.188),
  ]);
  const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 12, 0.01, 8, false),
    new THREE.MeshStandardMaterial({ color: 0xa23b3b, roughness: 0.42 })
  );
  headGroup.add(smile);

  // Center-parted dark hair pulled smoothly back (no self-shadow across eyes/face!)
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.238, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  hairCap.position.set(0, 0.032, -0.028);
  hairCap.rotation.x = -0.34;
  hairCap.castShadow = false;
  headGroup.add(hairCap);

  // Soft center-parted front hair sweep + delicate side strands
  [-1, 1].forEach((side) => {
    const partSweep = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.14, 8, 12), hairMat);
    partSweep.position.set(side * 0.115, 0.145, 0.125);
    partSweep.rotation.set(0.32, side * 0.25, -side * 0.78);
    headGroup.add(partSweep);

    // Delicate face-framing wisp
    const wisp = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.12, 6, 8), hairMat);
    wisp.position.set(side * 0.165, 0.015, 0.13);
    wisp.rotation.z = side * 0.18;
    headGroup.add(wisp);
  });

  // LONG SCULPTED BRAIDED PONYTAIL (matching her sunset aiming photo!)
  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 0.06, -0.22);
  headGroup.add(ponytailPivot);

  const hairTie = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.016, 10, 18), goldMat);
  hairTie.rotation.x = 0.55;
  ponytailPivot.add(hairTie);

  // Overlapping braided segments tapering gracefully down her back
  for (let i = 0; i < 7; i++) {
    const r = 0.048 - i * 0.0042;
    const seg = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), hairMat);
    seg.scale.set(1.15, 0.92, 0.85);
    seg.position.set(
      (i % 2 === 0 ? 1 : -1) * 0.012,
      -0.06 - i * 0.068,
      -0.055 - Math.sin(i * 0.35) * 0.025
    );
    seg.castShadow = true;
    ponytailPivot.add(seg);
  }

  // Lower braid elastic + soft hair tassel tip
  const lowerTie = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.008, 8, 14), redAccentMat);
  lowerTie.rotation.x = Math.PI / 2;
  lowerTie.position.set(0, -0.52, -0.065);
  ponytailPivot.add(lowerTie);

  const braidTip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.14, 10), hairMat);
  braidTip.position.set(0, -0.59, -0.065);
  braidTip.rotation.x = Math.PI;
  ponytailPivot.add(braidTip);

  // --- ARMS (Red-trimmed short jersey sleeves + signature BLACK COMPRESSION SLEEVES!) ---
  function makeArm(side) {
    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.set(side * 0.225, 0.42, 0);

    // Jersey short sleeve
    const sleeve = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.066, 0.12, 8, 12),
      sleeveBlackMat
    );
    sleeve.position.y = -0.06;
    sleeve.castShadow = true;
    shoulderPivot.add(sleeve);

    // Iconic red sleeve band (from Photo 1!)
    const sleeveCuff = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.062, 0.032, 12),
      redAccentMat
    );
    sleeveCuff.position.y = -0.13;
    shoulderPivot.add(sleeveCuff);

    // Upper arm (wearing sleek black compression sleeve!)
    const upperArm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.048, 0.16, 8, 12),
      sleeveBlackMat
    );
    upperArm.position.y = -0.19;
    upperArm.castShadow = true;
    shoulderPivot.add(upperArm);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = -0.29;
    shoulderPivot.add(elbowPivot);

    // Forearm fully wrapped in signature black compression sleeve
    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.044, 0.21, 8, 12),
      sleeveBlackMat
    );
    forearm.position.y = -0.13;
    forearm.castShadow = true;
    elbowPivot.add(forearm);

    const handGroup = new THREE.Group();
    handGroup.position.y = -0.27;
    elbowPivot.add(handGroup);

    const handMesh = new THREE.Mesh(new THREE.SphereGeometry(0.047, 12, 12), skinMat);
    handMesh.scale.set(0.95, 1.05, 0.85);
    handGroup.add(handMesh);

    return { shoulderPivot, elbowPivot, handGroup };
  }

  const leftArm = makeArm(1);
  const rightArm = makeArm(-1);
  torso.add(leftArm.shoulderPivot, rightArm.shoulderPivot);

  // Attach Siddhi's signature White Compound Bow to her left hand
  const bowRig = createOlympicRecurveBow();
  bowRig.group.position.set(0.02, -0.03, 0.03);
  leftArm.handGroup.add(bowRig.group);

  // --- ANIMATION STATE MACHINE ---
  const state = {
    mode: 'idle',
    drawAmount: 0,
    targetDraw: 0,
    hasArrow: false,
    bowVisible: true,
    walkPhase: 0,
    celebrateTimer: 0,
    releaseTimer: 0,
    aimPitch: 0,
  };

  function setMode(mode) {
    state.mode = mode;
    if (mode === 'celebrate') {
      state.celebrateTimer = 3.5;
      victoryMedal.visible = true;
    }
    if (mode === 'release') state.releaseTimer = 0.65;
  }

  function setMedalVisible(visible) {
    victoryMedal.visible = visible;
  }

  function setBowVisible(visible) {
    state.bowVisible = visible;
    bowRig.group.visible = visible;
    quiverGroup.visible = visible;
  }

  function setDrawAmount(amount, showArrow = true) {
    state.targetDraw = THREE.MathUtils.clamp(amount, 0, 1);
    state.hasArrow = showArrow;
  }

  function getArrowLaunchTransform() {
    root.updateMatrixWorld(true);
    const pos = new THREE.Vector3();
    const quat = new THREE.Quaternion();
    bowRig.knockedArrow.getWorldPosition(pos);
    bowRig.knockedArrow.getWorldQuaternion(quat);
    return { position: pos, quaternion: quat };
  }

  function update(dt, elapsed, isMoving = false) {
    const smooth = Math.min(1, dt * 10);

    let active = state.mode;
    if (state.releaseTimer > 0) {
      state.releaseTimer = Math.max(0, state.releaseTimer - dt);
      active = 'release';
      if (state.releaseTimer === 0 && state.mode === 'release') {
        state.mode = 'idle';
      }
    } else if (state.celebrateTimer > 0 && state.mode === 'celebrate') {
      state.celebrateTimer = Math.max(0, state.celebrateTimer - dt);
      if (state.celebrateTimer === 0) state.mode = 'idle';
    } else if (isMoving && active !== 'aim' && active !== 'draw') {
      active = 'walk';
    }

    const goalDraw =
      active === 'draw' ? state.targetDraw : active === 'aim' ? Math.max(0.25, state.targetDraw) : 0;
    state.drawAmount = THREE.MathUtils.lerp(state.drawAmount, goalDraw, Math.min(1, dt * 14));
    bowRig.setDraw(state.drawAmount, state.hasArrow && (active === 'aim' || active === 'draw'));

    let hipsY = 0.84 + Math.sin(elapsed * 2.4) * 0.012;
    let torsoRotY = 0;
    let torsoRotX = 0;
    let headRotY = Math.sin(elapsed * 1.1) * 0.06;
    let headRotX = 0;

    let lLegX = 0;
    let rLegX = 0;
    let lKneeX = 0;
    let rKneeX = 0;

    let lShoulderX = 0.1;
    let lShoulderZ = 0.14;
    let lElbowX = -0.35;
    let rShoulderX = 0.08;
    let rShoulderZ = -0.12;
    let rElbowX = -0.25;
    let rElbowZ = 0;

    let bowRotX = 0.25;
    let bowRotY = 0;
    let bowRotZ = 0;

    let ponyPitch = Math.sin(elapsed * 2.4) * 0.05;
    let ponyYaw = Math.sin(elapsed * 1.5) * 0.07;

    if (active === 'walk') {
      state.walkPhase += dt * 9.5;
      const w = state.walkPhase;
      hipsY = 0.84 + Math.abs(Math.sin(w)) * 0.055;
      lLegX = Math.sin(w) * 0.62;
      rLegX = -Math.sin(w) * 0.62;
      lKneeX = Math.max(0, -Math.cos(w)) * 0.65;
      rKneeX = Math.max(0, Math.cos(w)) * 0.65;

      torsoRotY = Math.sin(w) * 0.1;
      lShoulderX = -Math.sin(w) * 0.42;
      rShoulderX = Math.sin(w) * 0.5;
      lElbowX = -0.45;
      rElbowX = -0.4;
      ponyPitch = 0.16 + Math.abs(Math.sin(w)) * 0.2;
      ponyYaw = Math.cos(w) * 0.16;
    } else if (active === 'aim' || active === 'draw' || active === 'release') {
      // Authentic sideways archery form matching Photo 2!
      torsoRotY = -1.48;
      headRotY = 1.48;
      headRotX = state.aimPitch * 0.35;

      lLegX = -0.06;
      rLegX = 0.06;

      lShoulderX = 0;
      lShoulderZ = 1.56 + state.aimPitch;
      lElbowX = 0;

      // Exact Euler XYZ rotation aligning bow +Y -> world UP and bow +Z -> world +Z (target)!
      bowRotX = Math.PI / 2;
      bowRotY = 0;
      bowRotZ = -Math.PI / 2;

      // High right drawing elbow pulling string smoothly back to jawline anchor!
      const pull = active === 'release' ? 1.15 : state.drawAmount;
      rShoulderX = -0.14;
      rShoulderZ = -1.48 - pull * 0.12;
      rElbowX = -0.22;
      rElbowZ = 2.05 + pull * 0.52;

      eyebrows[0].position.y = 0.07;
      eyebrows[1].position.y = 0.07;
    } else if (active === 'celebrate') {
      const bounce = Math.abs(Math.sin(elapsed * 7.5));
      hipsY = 0.84 + bounce * 0.24;
      lLegX = -bounce * 0.22;
      rLegX = bounce * 0.18;
      lShoulderZ = 2.65 + Math.sin(elapsed * 12) * 0.18;
      rShoulderZ = -2.65 - Math.sin(elapsed * 12) * 0.18;
      lElbowX = -0.3;
      rElbowX = -0.35;
      headRotX = -0.15;
      ponyPitch = 0.3 + bounce * 0.25;
    } else if (active === 'wave') {
      rShoulderZ = -2.45;
      rElbowX = -0.6 + Math.sin(elapsed * 9) * 0.32;
      headRotY = Math.sin(elapsed * 2.5) * 0.12;
    } else if (active === 'ride') {
      // Seated naturally on her Ola Electric Scooty gripping both handlebars!
      hipsY = 0.56 + Math.sin(elapsed * 14) * 0.012;
      torsoRotX = 0.14;
      lLegX = -1.25;
      rLegX = -1.25;
      lKneeX = 1.28;
      rKneeX = 1.28;
      lShoulderX = -0.95;
      rShoulderX = -0.95;
      lShoulderZ = 0.18;
      rShoulderZ = -0.18;
      lElbowX = -0.35;
      rElbowX = -0.35;
      headRotY = Math.sin(elapsed * 1.4) * 0.08;
      ponyPitch = 0.55 + Math.sin(elapsed * 11) * 0.12;
      ponyYaw = Math.cos(elapsed * 7) * 0.1;
    } else if (active === 'sleep') {
      // Peaceful resting pose tucked inside bed
      hipsY = 0.84 + Math.sin(elapsed * 1.2) * 0.008;
      lShoulderZ = 0.18;
      rShoulderZ = -0.18;
      lElbowX = -0.5;
      rElbowX = -0.5;
      headRotY = 0.18;
      headRotX = 0.08;
      ponyPitch = -0.1;
    } else if (active === 'bow_blessing') {
      // Respectful warm bow with folded hands receiving Maa's Aashirwad blessing
      hipsY = 0.78;
      torsoRotX = 0.42;
      headRotX = 0.25;
      lShoulderX = -0.95;
      rShoulderX = -0.95;
      lShoulderZ = -0.22;
      rShoulderZ = 0.22;
      lElbowX = -1.1;
      rElbowX = -1.1;
      ponyPitch = 0.2;
    }

    if (active !== 'aim' && active !== 'draw' && active !== 'release') {
      eyebrows[0].position.y = 0.08;
      eyebrows[1].position.y = 0.08;
    }

    hips.position.y = THREE.MathUtils.lerp(hips.position.y, hipsY, smooth);
    torso.rotation.y = THREE.MathUtils.lerp(torso.rotation.y, torsoRotY, smooth);
    torso.rotation.x = THREE.MathUtils.lerp(torso.rotation.x, torsoRotX, smooth);
    headGroup.rotation.y = THREE.MathUtils.lerp(headGroup.rotation.y, headRotY, smooth);
    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headRotX, smooth);

    leftLeg.hipPivot.rotation.x = THREE.MathUtils.lerp(leftLeg.hipPivot.rotation.x, lLegX, smooth);
    rightLeg.hipPivot.rotation.x = THREE.MathUtils.lerp(rightLeg.hipPivot.rotation.x, rLegX, smooth);
    leftLeg.kneePivot.rotation.x = THREE.MathUtils.lerp(leftLeg.kneePivot.rotation.x, lKneeX, smooth);
    rightLeg.kneePivot.rotation.x = THREE.MathUtils.lerp(rightLeg.kneePivot.rotation.x, rKneeX, smooth);

    leftArm.shoulderPivot.rotation.x = THREE.MathUtils.lerp(
      leftArm.shoulderPivot.rotation.x,
      lShoulderX,
      smooth
    );
    leftArm.shoulderPivot.rotation.z = THREE.MathUtils.lerp(
      leftArm.shoulderPivot.rotation.z,
      lShoulderZ,
      smooth
    );
    leftArm.elbowPivot.rotation.x = THREE.MathUtils.lerp(
      leftArm.elbowPivot.rotation.x,
      lElbowX,
      smooth
    );

    rightArm.shoulderPivot.rotation.x = THREE.MathUtils.lerp(
      rightArm.shoulderPivot.rotation.x,
      rShoulderX,
      smooth
    );
    rightArm.shoulderPivot.rotation.z = THREE.MathUtils.lerp(
      rightArm.shoulderPivot.rotation.z,
      rShoulderZ,
      smooth
    );
    rightArm.elbowPivot.rotation.x = THREE.MathUtils.lerp(
      rightArm.elbowPivot.rotation.x,
      rElbowX,
      smooth
    );
    rightArm.elbowPivot.rotation.z = THREE.MathUtils.lerp(
      rightArm.elbowPivot.rotation.z,
      rElbowZ,
      smooth
    );

    bowRig.group.rotation.x = THREE.MathUtils.lerp(bowRig.group.rotation.x, bowRotX, smooth);
    bowRig.group.rotation.y = THREE.MathUtils.lerp(bowRig.group.rotation.y, bowRotY, smooth);
    bowRig.group.rotation.z = THREE.MathUtils.lerp(bowRig.group.rotation.z, bowRotZ, smooth);

    ponytailPivot.rotation.x = THREE.MathUtils.lerp(ponytailPivot.rotation.x, ponyPitch, smooth);
    ponytailPivot.rotation.y = THREE.MathUtils.lerp(ponytailPivot.rotation.y, ponyYaw, smooth);
  }

  return {
    root,
    bowRig,
    state,
    setMode,
    setMedalVisible,
    setBowVisible,
    setDrawAmount,
    getArrowLaunchTransform,
    update,
  };
}
