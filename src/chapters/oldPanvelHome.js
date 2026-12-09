import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';
import { createSiddhiArcher } from '../models/siddhiArcher.js';
import {
  createArcheryKitCase,
  createButterflyFlock,
  createCelebrationSystem,
  createStylizedTree,
  createThoughtCloud3D,
  createWildflowerPatch,
} from '../models/props.js';
import { createClockScreenTexture } from './packingAndHome.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * Helper to create a grand museum-quality gilded 3D photo frame!
 */
export function createGrandPhotoFrame(photoUrl, width = 2.4, height = 3.1, caption = '', isGoldFrame = false) {
  const frameGroup = new THREE.Group();

  const frameColor = isGoldFrame ? 0xd9a13b : 0x8b5a34;
  const outer = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.24, height + 0.34, 0.09),
    new THREE.MeshStandardMaterial({
      color: frameColor,
      roughness: isGoldFrame ? 0.26 : 0.72,
      metalness: isGoldFrame ? 0.78 : 0.08,
    })
  );
  outer.castShadow = true;
  frameGroup.add(outer);

  const matBoard = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.1, height + 0.2, 0.065),
    new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.7 })
  );
  matBoard.position.z = 0.025;
  frameGroup.add(matBoard);

  const loader = new THREE.TextureLoader();
  const photoTex = loader.load(photoUrl);
  photoTex.colorSpace = THREE.SRGBColorSpace;

  const photoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(width, height * 0.88),
    new THREE.MeshStandardMaterial({
      map: photoTex,
      roughness: 0.36,
      metalness: 0.03,
    })
  );
  photoPlane.position.set(0, 0.055, 0.062);
  photoPlane.userData.isOlympicFrame = isGoldFrame;
  frameGroup.add(photoPlane);

  if (caption) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 68;
    const ctx = c.getContext('2d');
    ctx.fillStyle = isGoldFrame ? '#102046' : '#fffaf0';
    ctx.fillRect(0, 0, 512, 68);
    ctx.fillStyle = isGoldFrame ? '#facc15' : '#1e293b';
    ctx.font = '800 24px "Outfit", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(caption, 256, 43);
    const capTex = new THREE.CanvasTexture(c);
    capTex.colorSpace = THREE.SRGBColorSpace;
    const capMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(width, 0.24),
      new THREE.MeshBasicMaterial({ map: capTex })
    );
    capMesh.position.set(0, -height * 0.455, 0.064);
    frameGroup.add(capMesh);
  }

  return frameGroup;
}

/**
 * CHAPTER 3: Big Old Panvel Home — Dinner, Overthinking Doubts, GIANT Olympic Gold Dream Frame,
 * Starry Night Sleep, and Magical Time-Lapse Sunrise!
 */
export function createOldPanvelHomeChapter(callbacks = {}) {
  const group = new THREE.Group();
  group.name = 'Chapter3_OldPanvelHome';

  // Lush green Old Panvel nature garden surrounding the cutaway home!
  const gardenBase = new THREE.Mesh(
    new THREE.CylinderGeometry(14.5, 13.8, 0.9, 48),
    new THREE.MeshStandardMaterial({ color: 0x3e8844, roughness: 0.9 })
  );
  gardenBase.position.set(0, -0.55, 0);
  gardenBase.receiveShadow = true;
  group.add(gardenBase);

  // Swaying trees & wildflowers outside the home windows!
  [
    ['round', -9.8, -5.2, 1.2],
    ['palm', 10.2, -4.8, 1.15],
    ['pine', -8.8, 5.8, 1.05],
    ['round', 9.6, 5.2, 1.1],
    ['round', 1.2, -9.2, 1.25],
  ].forEach(([t, x, z, s]) => {
    const tr = createStylizedTree(t, s);
    tr.position.set(x, -0.1, z);
    group.add(tr);
  });
  const gardenFlowers = createWildflowerPatch(28, 11.5);
  gardenFlowers.position.y = -0.1;
  group.add(gardenFlowers);

  // --- SPACIOUS CUTAWAY OLD PANVEL HOME FLOOR & WALLS (13.6 x 8.4) ---
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xc28a58, roughness: 0.72 });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.35, 8.4), floorMat);
  floor.position.set(0, -0.02, 0);
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfbf3e6, roughness: 0.86 });
  const accentWallMat = new THREE.MeshStandardMaterial({ color: 0xeff4fb, roughness: 0.85 });

  // Tall spacious back wall (5.4 units tall so the GIANT Olympic frame breathes majestically!)
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(13.6, 5.4, 0.28), wallMat);
  backWall.position.set(0, 2.7, -4.06);
  backWall.receiveShadow = true;
  group.add(backWall);

  // Left bedroom wall
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.4, 8.4), accentWallMat);
  leftWall.position.set(-6.66, 2.7, 0);
  leftWall.receiveShadow = true;
  group.add(leftWall);

  // Warm wooden low room divider separating Cozy Bedroom (left/center) & Dining Area (right)
  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 2.5, 4.4),
    new THREE.MeshStandardMaterial({ color: 0x8d5b34, roughness: 0.78 })
  );
  divider.position.set(2.35, 1.25, -1.8);
  divider.castShadow = true;
  group.add(divider);

  // =========================================================================
  // RIGHT WING: COZY DINING AREA (Warm Indian Home-Cooked Dinner!)
  // =========================================================================
  const diningGroup = new THREE.Group();
  diningGroup.position.set(4.5, 0.15, 0.35);
  group.add(diningGroup);

  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a4824, roughness: 0.72 });
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.12, 1.65), woodMat);
  tableTop.position.y = 0.88;
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  diningGroup.add(tableTop);
  [
    [-0.95, -0.65],
    [0.95, -0.65],
    [-0.95, 0.65],
    [0.95, 0.65],
  ].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.88, 0.12), woodMat);
    leg.position.set(lx, 0.44, lz);
    diningGroup.add(leg);
  });

  // Cozy wooden dining chairs
  [-1.35, 1.35].forEach((cx) => {
    const chair = new THREE.Group();
    chair.position.set(cx, 0, 0);
    const cSeat = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.08, 0.55), woodMat);
    cSeat.position.y = 0.5;
    chair.add(cSeat);
    const cBack = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.6, 0.55), woodMat);
    cBack.position.set(cx > 0 ? 0.24 : -0.24, 0.82, 0);
    chair.add(cBack);
    diningGroup.add(chair);
  });

  // Home-cooked Indian Dinner Thali (brass plate, dal bowl, warm golden rotis, sabzi, water glass)
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6b84c, metalness: 0.7, roughness: 0.28 });
  const thali = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.03, 24), brassMat);
  thali.position.set(-0.22, 0.96, 0.08);
  diningGroup.add(thali);

  // Dal katori & sabzi katori
  const dalBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.065, 0.065, 14), brassMat);
  dalBowl.position.set(-0.34, 1.0, -0.02);
  diningGroup.add(dalBowl);
  const dalFill = new THREE.Mesh(
    new THREE.CircleGeometry(0.08, 12),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
  );
  dalFill.rotation.x = -Math.PI / 2;
  dalFill.position.set(-0.34, 1.036, -0.02);
  diningGroup.add(dalFill);

  const sabziBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 0.065, 14), brassMat);
  sabziBowl.position.set(-0.14, 1.0, -0.06);
  diningGroup.add(sabziBowl);
  const sabziFill = new THREE.Mesh(
    new THREE.CircleGeometry(0.075, 12),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 })
  );
  sabziFill.rotation.x = -Math.PI / 2;
  sabziFill.position.set(-0.14, 1.036, -0.06);
  diningGroup.add(sabziFill);

  // Warm soft rotis stacked on thali
  for (let r = 0; r < 2; r++) {
    const roti = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.015, 16),
      new THREE.MeshStandardMaterial({ color: 0xe6be8a, roughness: 0.85 })
    );
    roti.position.set(-0.12, 0.985 + r * 0.018, 0.18);
    diningGroup.add(roti);
  }

  // Rising warm food steam wisps!
  const steamWisps = [];
  for (let i = 0; i < 6; i++) {
    const wisp = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 })
    );
    wisp.position.set(-0.24 + (i % 3) * 0.08, 1.15 + i * 0.12, 0.02);
    diningGroup.add(wisp);
    steamWisps.push({ mesh: wisp, offset: i * 0.65 });
  }

  // Warm pendant hanging lamp over dining table
  const pendantLight = new THREE.PointLight(0xffba6b, 3.6, 10);
  pendantLight.position.set(0, 2.7, 0);
  diningGroup.add(pendantLight);
  const pendantShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.36, 0.28, 18, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.85,
      side: THREE.DoubleSide,
    })
  );
  pendantShade.position.set(0, 2.85, 0);
  diningGroup.add(pendantShade);

  // =========================================================================
  // LEFT & CENTER: BIG SPACIOUS BEDROOM + GIANT OLYMPIC GOLD DREAM PORTRAIT!
  // =========================================================================
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 0.04, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x1e3563, roughness: 0.95 })
  );
  rug.position.set(-1.7, 0.18, 0.55);
  rug.receiveShadow = true;
  group.add(rug);

  // Plush Big Cozy Bed (on left side of bedroom)
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-4.65, 0.15, -0.75);
  group.add(bedGroup);

  const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.5, 3.65), woodMat);
  bedFrame.position.y = 0.25;
  bedFrame.castShadow = true;
  bedGroup.add(bedFrame);

  const headboard = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.45, 0.18), woodMat);
  headboard.position.set(0, 0.95, -1.78);
  bedGroup.add(headboard);

  const mattress = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 0.36, 3.45),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
  );
  mattress.position.y = 0.64;
  bedGroup.add(mattress);

  const quilt = new THREE.Mesh(
    new THREE.BoxGeometry(2.42, 0.42, 2.38),
    new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.86 })
  );
  quilt.position.set(0, 0.68, 0.52);
  bedGroup.add(quilt);

  const pillow = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 0.24, 0.68),
    new THREE.MeshStandardMaterial({ color: 0xfff8e7, roughness: 0.86 })
  );
  pillow.position.set(0, 0.9, -1.25);
  bedGroup.add(pillow);

  // Nightstand + warm dimming lamp + dynamic digital clock
  const nightstand = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.82, 0.92), woodMat);
  nightstand.position.set(-2.75, 0.56, -3.1);
  nightstand.castShadow = true;
  group.add(nightstand);

  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.28, 0.34, 16, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xffedd5,
      emissive: 0xffb347,
      emissiveIntensity: 0.95,
      side: THREE.DoubleSide,
    })
  );
  lampShade.position.set(-2.95, 1.42, -3.22);
  group.add(lampShade);

  const bedroomLamp = new THREE.PointLight(0xffcb8c, 4.8, 16);
  bedroomLamp.position.set(-2.4, 2.7, -1.2);
  group.add(bedroomLamp);

  // Soft warm Pixar fill light from front-center of room so Siddhi's jersey & face never look dark!
  const roomFillLight = new THREE.PointLight(0xffe9cc, 3.6, 18);
  roomFillLight.position.set(-0.6, 3.4, 3.2);
  group.add(roomFillLight);

  const clockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.52, 0.26, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 })
  );
  clockBody.position.set(-2.52, 1.1, -2.92);
  group.add(clockBody);

  const clockScreenMat = new THREE.MeshBasicMaterial({
    map: createClockScreenTexture('09:45 PM', 'HOME SWEET HOME'),
  });
  const clockScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.45, 0.19), clockScreenMat);
  clockScreen.position.set(-2.52, 1.1, -2.815);
  group.add(clockScreen);

  // =========================================================================
  // GIANT CENTERPIECE GILDED OLYMPIC GOLD DREAM PORTRAIT ON BEDROOM WALL!!
  // =========================================================================
  const olympicFrame = createGrandPhotoFrame(
    JOURNEY_CONFIG.photos.olympicDream,
    2.85,
    3.65,
    '★ OLYMPIC GOLD DREAM • SIDDHI ★',
    true
  );
  olympicFrame.position.set(-0.25, 2.85, -3.86);
  group.add(olympicFrame);

  // Dedicated warm golden spotlight illuminating her GIANT Olympic Gold portrait!
  const frameLight = new THREE.PointLight(0xffe596, 5.2, 10);
  frameLight.position.set(-0.25, 4.75, -2.15);
  group.add(frameLight);

  // Brass picture light bar mounted directly above the giant frame
  const picLampBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 1.65, 12),
    new THREE.MeshStandardMaterial({
      color: 0xf5be41,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.9,
      metalness: 0.85,
      roughness: 0.2,
    })
  );
  picLampBar.rotation.z = Math.PI / 2;
  picLampBar.position.set(-0.25, 4.95, -3.55);
  group.add(picLampBar);

  // Real Mumbai State Gold & Bullseye keepsake frames flanking her bedroom walls!
  const frameMedal = createGrandPhotoFrame(
    JOURNEY_CONFIG.photos.medal,
    1.12,
    1.42,
    'MUMBAI STATE GOLD',
    false
  );
  frameMedal.position.set(-3.35, 3.0, -3.88);
  group.add(frameMedal);

  const frameBullseye = createGrandPhotoFrame(
    JOURNEY_CONFIG.photos.bullseye,
    1.18,
    1.45,
    'ALL IN GOLD',
    false
  );
  frameBullseye.position.set(-6.48, 2.8, -0.75);
  frameBullseye.rotation.y = Math.PI / 2;
  group.add(frameBullseye);

  const frameSunset = createGrandPhotoFrame(
    JOURNEY_CONFIG.photos.sunsetAim,
    1.65,
    1.1,
    'PRACTICE EVERY DAY',
    false
  );
  frameSunset.position.set(-6.48, 2.75, 1.65);
  frameSunset.rotation.y = Math.PI / 2;
  group.add(frameSunset);

  // Panoramic Nature Window in Back-Right Wall (transitions starry night -> golden sunrise!)
  const winFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 2.1, 0.16),
    woodMat
  );
  winFrame.position.set(4.55, 2.95, -3.9);
  group.add(winFrame);

  const winSkyMat = new THREE.MeshBasicMaterial({ color: 0x131d47 });
  const winSky = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 1.85), winSkyMat);
  winSky.position.set(4.55, 2.95, -3.81);
  group.add(winSky);

  const windowMoon = new THREE.Mesh(
    new THREE.CircleGeometry(0.28, 18),
    new THREE.MeshBasicMaterial({ color: 0xfef08a })
  );
  windowMoon.position.set(5.1, 3.32, -3.79);
  group.add(windowMoon);

  // Morning golden sunbeam shaft (fades in during sunrise!)
  const sunriseBeamMat = new THREE.MeshBasicMaterial({
    color: 0xffe49e,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const sunriseBeam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 7.5, 18, 1, true), sunriseBeamMat);
  sunriseBeam.position.set(3.2, 2.1, -1.2);
  sunriseBeam.rotation.set(0.85, 0, 0.35);
  group.add(sunriseBeam);

  // Her packed archery case resting ready in bedroom corner
  const cornerCase = createArcheryKitCase();
  cornerCase.lidPivot.rotation.x = 0;
  cornerCase.group.position.set(1.25, 0.16, -2.55);
  cornerCase.group.rotation.y = -0.3;
  group.add(cornerCase.group);

  // --- FLOATING 3D OVERTHINKING THOUGHT CLOUDS (above her BED while trying to sleep!) ---
  const doubtCloudsGroup = new THREE.Group();
  const doubtPositions = [
    [-5.55, 2.65, -0.35],
    [-4.35, 3.35, -1.65],
    [-3.15, 2.55, -0.15],
  ];
  const doubtClouds = JOURNEY_CONFIG.overthinkingThoughts.map((txt, idx) => {
    const sp = createThoughtCloud3D(txt, 'doubt', 0.72);
    const [px, py, pz] = doubtPositions[idx % doubtPositions.length];
    sp.position.set(px, py, pz);
    doubtCloudsGroup.add(sp);
    return { sprite: sp, baseY: py, phase: idx * 2.1 };
  });
  doubtCloudsGroup.visible = false;
  group.add(doubtCloudsGroup);

  // Radiant Champion Affirmation Cloud positioned neatly to the RIGHT side (never blocking her Olympic portrait!)
  const champCloudsGroup = new THREE.Group();
  const champClouds = [
    createThoughtCloud3D('I AM A CHAMPION! 🥇', 'champion', 0.78),
    createThoughtCloud3D('One Arrow at a Time → Olympic Gold!', 'champion', 0.72),
  ];
  champClouds[0].position.set(1.65, 3.2, -1.95);
  champClouds[1].position.set(-2.35, 2.25, -1.65);
  champClouds.forEach((sp) => champCloudsGroup.add(sp));
  champCloudsGroup.visible = false;
  group.add(champCloudsGroup);

  // Starfield & fireflies + morning butterflies
  const starCount = 160;
  const sPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    sPos[i * 3] = (Math.random() - 0.5) * 44;
    sPos[i * 3 + 1] = 6.5 + Math.random() * 14;
    sPos[i * 3 + 2] = -24 + Math.random() * 20;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xfff8dc, size: 0.24, transparent: true, opacity: 0.85 });
  const stars = new THREE.Points(starGeo, starMat);
  group.add(stars);

  const butterflies = createButterflyFlock(6, 12);
  butterflies.group.visible = false;
  group.add(butterflies.group);

  const celebration = createCelebrationSystem();
  group.add(celebration.group);

  // --- SIDDHI CHARACTER ---
  const siddhi = createSiddhiArcher();
  siddhi.setBowVisible(false);
  siddhi.setMedalVisible(false);
  group.add(siddhi.root);

  // --- AUTOMATIC ~16-SECOND CINEMATIC TIMELINE INSIDE OLD PANVEL HOME!
  // 0.0s -> dinner (eat warm homemade food)
  // 3.5s -> try-sleep (lies in bed, overthinking thoughts appear above her bed!)
  // 7.5s -> dream-frame (gets up & stands before giant unobstructed Olympic Gold frame!)
  // 11.5s -> sleep (returns to bed for calm peaceful starry night sleep)
  // 14.0s -> sunrise (smooth night -> 5:00 AM golden morning transformation!)
  // 16.5s -> complete (ready for Chapter 4!)
  let beat = 'dinner';
  let inspired = false;
  let sunriseT = 0;
  let seqTime = 0;
  let seqPlaying = true;
  let seqFinished = false;

  const nightAtmo = {
    skyTop: new THREE.Color('#0c1234'),
    skyBottom: new THREE.Color('#282f68'),
    fogColor: new THREE.Color('#191f48'),
    sunColor: new THREE.Color('#9ec5fe'),
    sunIntensity: 1.0,
    ambientColor: new THREE.Color('#a6b4e8'),
    ambientIntensity: 0.82,
  };
  const morningAtmo = {
    skyTop: new THREE.Color('#ff9b6a'),
    skyBottom: new THREE.Color('#fff2cc'),
    fogColor: new THREE.Color('#ffdca8'),
    sunColor: new THREE.Color('#ffe09e'),
    sunIntensity: 2.3,
    ambientColor: new THREE.Color('#fff0d6'),
    ambientIntensity: 1.08,
  };

  const liveAtmo = {
    skyTop: nightAtmo.skyTop.clone(),
    skyBottom: nightAtmo.skyBottom.clone(),
    fogColor: nightAtmo.fogColor.clone(),
    sunColor: nightAtmo.sunColor.clone(),
    sunIntensity: nightAtmo.sunIntensity,
    sunPos: new THREE.Vector3(10, 14, -12),
    ambientColor: nightAtmo.ambientColor.clone(),
    ambientIntensity: nightAtmo.ambientIntensity,
  };

  function setClockLabel(timeStr, sub) {
    clockScreenMat.map?.dispose();
    clockScreenMat.map = createClockScreenTexture(timeStr, sub);
    clockScreenMat.needsUpdate = true;
  }

  function applyAtmosphere(t) {
    liveAtmo.skyTop.lerpColors(nightAtmo.skyTop, morningAtmo.skyTop, t);
    liveAtmo.skyBottom.lerpColors(nightAtmo.skyBottom, morningAtmo.skyBottom, t);
    liveAtmo.fogColor.lerpColors(nightAtmo.fogColor, morningAtmo.fogColor, t);
    liveAtmo.sunColor.lerpColors(nightAtmo.sunColor, morningAtmo.sunColor, t);
    liveAtmo.ambientColor.lerpColors(nightAtmo.ambientColor, morningAtmo.ambientColor, t);
    liveAtmo.sunIntensity = THREE.MathUtils.lerp(nightAtmo.sunIntensity, morningAtmo.sunIntensity, t);
    liveAtmo.ambientIntensity = THREE.MathUtils.lerp(nightAtmo.ambientIntensity, morningAtmo.ambientIntensity, t);

    starMat.opacity = Math.max(0, 0.88 - t * 1.1);
    winSkyMat.color.lerpColors(new THREE.Color(0x131d47), new THREE.Color(0xffd285), t);
    windowMoon.visible = t < 0.45;
    sunriseBeamMat.opacity = Math.max(0, (t - 0.35) * 0.22);
    butterflies.group.visible = t > 0.65;
  }

  function setBeat(newBeat) {
    beat = newBeat;
    doubtCloudsGroup.visible = false;
    champCloudsGroup.visible = false;
    siddhi.root.rotation.set(0, 0, 0);

    if (beat === 'dinner') {
      sunriseT = 0;
      inspired = false;
      applyAtmosphere(0);
      setClockLabel('09:30 PM', 'DINNER TIME');
      siddhi.root.position.set(3.25, 0.16, 0.45);
      siddhi.root.rotation.y = Math.PI / 2;
      siddhi.setMode('idle');
      bedroomLamp.intensity = 4.4;
      roomFillLight.intensity = 3.8;
      pendantLight.intensity = 4.4;
    } else if (beat === 'try-sleep') {
      // She lies down trying to sleep — AND THAT'S WHEN THE OVERTHINKING THOUGHTS APPEAR!
      sunriseT = 0;
      applyAtmosphere(0);
      setClockLabel('10:55 PM', 'OVERTHINKING...');
      siddhi.root.position.set(-4.65, 1.04, -0.35);
      siddhi.root.rotation.set(-Math.PI / 2, 0, 0);
      siddhi.setMode('sleep');
      doubtCloudsGroup.visible = true;
      bedroomLamp.intensity = 3.2;
      roomFillLight.intensity = 2.8;
      pendantLight.intensity = 1.0;
    } else if (beat === 'dream-frame') {
      // Gets out of bed and stands right in front of her GIANT UNOBSTRUCTED Olympic Gold Frame!
      sunriseT = 0;
      inspired = true;
      applyAtmosphere(0);
      setClockLabel('11:05 PM', 'OLYMPIC DREAM!');
      siddhi.root.position.set(-0.25, 0.18, -0.85);
      siddhi.root.rotation.y = Math.PI; // facing her giant Olympic Gold portrait!
      siddhi.setMode('idle');
      champCloudsGroup.visible = true;
      bedroomLamp.intensity = 4.4;
      roomFillLight.intensity = 4.4;
      frameLight.intensity = 6.8;
      soundEngine.playInspirationSparkle();
      celebration.burst(new THREE.Vector3(-0.25, 3.1, -2.9), 52);
    } else if (beat === 'sleep') {
      // Calm, inspired, peaceful deep night sleep under the stars!
      sunriseT = 0;
      applyAtmosphere(0);
      setClockLabel('11:20 PM', 'PEACEFUL SLEEP 🌙');
      siddhi.root.position.set(-4.65, 1.04, -0.35);
      siddhi.root.rotation.set(-Math.PI / 2, 0, 0);
      siddhi.setMode('sleep');
      bedroomLamp.intensity = 2.4;
      roomFillLight.intensity = 2.0;
      pendantLight.intensity = 0.8;
      soundEngine.playNightLullaby();
    } else if (beat === 'sunrise') {
      setClockLabel('05:00 AM', 'NATIONALS DAY!');
      siddhi.root.position.set(-2.35, 0.18, 0.25);
      siddhi.root.rotation.set(0, 0.4, 0);
      siddhi.setMode('wave');
      bedroomLamp.intensity = 2.4;
      roomFillLight.intensity = 3.4;
      pendantLight.intensity = 1.6;
      soundEngine.playMorningChime();
    }

    callbacks.onBeatChange?.(beat, inspired);
  }

  function handlePointerHit(hitObj) {
    if (beat === 'try-sleep' && hitObj?.userData?.isOlympicFrame) {
      setBeat('dream-frame');
      return true;
    }
    return false;
  }

  function getInteractiveObjects() {
    return [olympicFrame];
  }

  function getCameraPreset() {
    if (beat === 'dinner') {
      return {
        position: new THREE.Vector3(6.8, 3.3, 5.2),
        target: new THREE.Vector3(4.1, 1.15, 0.3),
      };
    }
    if (beat === 'try-sleep') {
      // Intimate bedroom view centered on Siddhi lying in bed with overthinking clouds floating above her
      return {
        position: new THREE.Vector3(-1.2, 3.7, 4.9),
        target: new THREE.Vector3(-4.35, 1.9, -0.9),
      };
    }
    if (beat === 'dream-frame') {
      // Cinematic slightly off-center 3/4 view showing Siddhi gazing up at her HUGE unobstructed Olympic portrait!
      return {
        position: new THREE.Vector3(-1.65, 2.55, 3.35),
        target: new THREE.Vector3(-0.25, 2.55, -3.7),
      };
    }
    if (beat === 'sleep') {
      return {
        position: new THREE.Vector3(-1.3, 4.0, 4.7),
        target: new THREE.Vector3(-4.2, 1.15, -1.0),
      };
    }
    // 'sunrise'
    return {
      position: new THREE.Vector3(1.8, 4.4, 7.6),
      target: new THREE.Vector3(-0.8, 2.1, -1.6),
    };
  }

  function onEnter() {
    inspired = false;
    seqTime = 0;
    seqPlaying = true;
    seqFinished = false;
    setBeat('dinner');
  }

  function update(dt, elapsed) {
    // Auto-advance the ~16.5s Old Panvel home sequence smoothly!
    if (seqPlaying && !seqFinished) {
      seqTime += dt;
      if (seqTime >= 3.4 && beat === 'dinner') {
        setBeat('try-sleep');
      } else if (seqTime >= 7.4 && beat === 'try-sleep') {
        setBeat('dream-frame');
      } else if (seqTime >= 11.6 && beat === 'dream-frame') {
        setBeat('sleep');
      } else if (seqTime >= 14.0 && beat === 'sleep') {
        setBeat('sunrise');
      } else if (seqTime >= 16.5 && !seqFinished) {
        seqFinished = true;
        callbacks.onSequenceComplete?.();
      }
    }

    // Animate warm food steam wisps rising over Indian thali
    steamWisps.forEach((sw) => {
      const cycle = (elapsed * 0.65 + sw.offset) % 1;
      sw.mesh.position.y = 1.08 + cycle * 0.65;
      sw.mesh.material.opacity = Math.sin(cycle * Math.PI) * 0.38;
      sw.mesh.scale.setScalar(0.7 + cycle * 0.8);
    });

    // Gentle floating Overthinking clouds above her bed / Champion clouds beside Olympic portrait
    if (doubtCloudsGroup.visible) {
      doubtClouds.forEach((dc) => {
        dc.sprite.position.y = dc.baseY + Math.sin(elapsed * 2.0 + dc.phase) * 0.1;
      });
    }
    if (champCloudsGroup.visible) {
      champClouds[0].position.y = 3.2 + Math.sin(elapsed * 2.4) * 0.08;
      champClouds[1].position.y = 2.25 + Math.cos(elapsed * 2.1) * 0.08;
    }

    // Smooth magical night -> morning sunrise transformation!
    if (beat === 'sunrise' && sunriseT < 1) {
      sunriseT = Math.min(1, sunriseT + dt * 0.48);
      applyAtmosphere(sunriseT);
    }

    if (butterflies.group.visible) butterflies.update(elapsed);
    siddhi.update(dt, elapsed, false);
    celebration.update(dt);
  }

  setBeat('dinner');

  return {
    group,
    atmosphere: liveAtmo,
    get cameraPreset() {
      return getCameraPreset();
    },
    get beat() {
      return beat;
    },
    get inspired() {
      return inspired;
    },
    get seqFinished() {
      return seqFinished;
    },
    setBeat,
    handlePointerHit,
    getInteractiveObjects,
    onEnter,
    update,
  };
}
