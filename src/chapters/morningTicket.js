import * as THREE from 'three';
import { JOURNEY_CONFIG } from '../data/quotes.js';
import { createSiddhiArcher } from '../models/siddhiArcher.js';
import { createArcheryKitCase } from '../models/props.js';
import { createClockScreenTexture } from './packingAndHome.js';
import {
  createTicketBackTexture,
  createTicketFrontTexture,
} from '../utils/textures.js';
import { soundEngine } from '../audio/soundEngine.js';

/**
 * CHAPTER 3: Early Morning Wake-Up (5:00 AM Sunrise) & Interactive 3D Train Ticket!
 * - Golden 5:00 AM dawn floods Siddhi's room with warm morning light beams
 * - Bedside alarm glows "05:00 AM — NATIONALS DAY!"
 * - Siddhi stands ready by her packed bow case
 * - Center stage floats a gorgeous interactive 3D Boarding Pass (Mumbai -> Kolkata -> Assam)
 *   featuring the printed WINNING QUOTE! Tilts smoothly with pointer & flips 180° on tap!
 */
export function createMorningTicketChapter() {
  const group = new THREE.Group();
  group.name = 'Chapter3_MorningTicket';

  // Cozy sunlit room stage backdrop (warmer sunrise palette)
  const floor = new THREE.Mesh(
    new THREE.BoxGeometry(8.5, 0.35, 7.2),
    new THREE.MeshStandardMaterial({ color: 0xc68f5c, roughness: 0.72 })
  );
  floor.position.y = -0.175;
  floor.receiveShadow = true;
  group.add(floor);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xfff5e6, roughness: 0.85 });
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(8.5, 4.6, 0.25), wallMat);
  backWall.position.set(0, 2.3, -3.45);
  backWall.receiveShadow = true;
  group.add(backWall);

  // Sunrise window pouring golden morning glow
  const winFrame = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 1.9, 0.14),
    new THREE.MeshStandardMaterial({ color: 0x8b5a34, roughness: 0.75 })
  );
  winFrame.position.set(1.6, 2.55, -3.3);
  group.add(winFrame);

  const winGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.35, 1.65),
    new THREE.MeshBasicMaterial({ color: 0xffd180 })
  );
  winGlow.position.set(1.6, 2.55, -3.22);
  group.add(winGlow);

  // Volumetric soft sunrise light shaft
  const sunBeam = new THREE.Mesh(
    new THREE.ConeGeometry(2.4, 6.2, 20, 1, true),
    new THREE.MeshBasicMaterial({
      color: 0xffe4a1,
      transparent: true,
      opacity: 0.12,
      side: THREE.DoubleSide,
      depthWrite: false,
    })
  );
  sunBeam.position.set(0.6, 1.8, -1.2);
  sunBeam.rotation.set(0.85, 0, 0.35);
  group.add(sunBeam);

  // Bedside table + 05:00 AM glowing alarm clock
  const nightstand = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.82, 0.9),
    new THREE.MeshStandardMaterial({ color: 0x8b5a34, roughness: 0.75 })
  );
  nightstand.position.set(-2.6, 0.41, -2.55);
  group.add(nightstand);

  const clockBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.28, 0.22),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35 })
  );
  clockBody.position.set(-2.6, 0.96, -2.38);
  group.add(clockBody);

  const clockScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.49, 0.21),
    new THREE.MeshBasicMaterial({
      map: createClockScreenTexture('05:00 AM', 'TRAIN DAY • ASSAM!'),
    })
  );
  clockScreen.position.set(-2.6, 0.96, -2.265);
  group.add(clockScreen);

  // Siddhi awake, refreshed & excited beside her packed bow case!
  const siddhi = createSiddhiArcher();
  siddhi.root.position.set(-2.25, 0, -0.6);
  siddhi.root.rotation.y = 0.48;
  siddhi.setBowVisible(false);
  siddhi.setMedalVisible(true);
  siddhi.setMode('wave');
  group.add(siddhi.root);

  const packedCase = createArcheryKitCase();
  packedCase.lidPivot.rotation.x = 0; // packed & ready!
  packedCase.group.position.set(-2.45, 0, 0.85);
  packedCase.group.rotation.y = 0.55;
  group.add(packedCase.group);

  // --- HERO INTERACTIVE 3D TRAIN TICKET (Mumbai -> Kolkata -> Assam + Winning Quote!) ---
  const ticketPivot = new THREE.Group();
  ticketPivot.position.set(0.55, 2.15, 1.35);
  group.add(ticketPivot);

  const frontTex = createTicketFrontTexture();
  const backTex = createTicketBackTexture();
  const goldEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.25,
    metalness: 0.85,
  });

  const ticketMesh = new THREE.Mesh(
    new THREE.BoxGeometry(3.85, 1.92, 0.048),
    [
      goldEdgeMat,
      goldEdgeMat,
      goldEdgeMat,
      goldEdgeMat,
      new THREE.MeshStandardMaterial({
        map: frontTex,
        roughness: 0.32,
        metalness: 0.14,
      }),
      new THREE.MeshStandardMaterial({
        map: backTex,
        roughness: 0.32,
        metalness: 0.14,
      }),
    ]
  );
  ticketMesh.castShadow = true;
  ticketMesh.userData.isTicket = true;
  ticketPivot.add(ticketMesh);

  // Golden morning shimmer light gliding across the 3D ticket
  const ticketGlow = new THREE.PointLight(0xffe194, 3.2, 8);
  ticketGlow.position.set(1.2, 2.8, 3.4);
  group.add(ticketGlow);

  // Morning floating sun motes
  const moteCount = 80;
  const mPos = new Float32Array(moteCount * 3);
  for (let i = 0; i < moteCount; i++) {
    mPos[i * 3] = (Math.random() - 0.5) * 9;
    mPos[i * 3 + 1] = 0.4 + Math.random() * 4.5;
    mPos[i * 3 + 2] = (Math.random() - 0.5) * 7;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(mPos, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ color: 0xffe49e, size: 0.085, transparent: true, opacity: 0.72 })
  );
  group.add(motes);

  // Interactive flip & tilt state
  let flipped = false;
  let flipAngle = 0;
  let pointerX = 0;
  let pointerY = 0;

  function flipTicket() {
    flipped = !flipped;
    soundEngine.playClick();
  }

  function setPointer(nx, ny) {
    pointerX = THREE.MathUtils.clamp(nx, -1, 1);
    pointerY = THREE.MathUtils.clamp(ny, -1, 1);
  }

  function handlePointerHit(hitObj) {
    if (hitObj?.userData?.isTicket) {
      flipTicket();
      return true;
    }
    return false;
  }

  function getInteractiveObjects() {
    return [ticketMesh];
  }

  function onEnter() {
    flipped = false;
    flipAngle = 0;
    soundEngine.playMorningChime();
  }

  function update(dt, elapsed) {
    const goalY = flipped ? Math.PI : 0;
    flipAngle = THREE.MathUtils.lerp(flipAngle, goalY, Math.min(1, dt * 7.5));

    ticketPivot.position.y = 2.12 + Math.sin(elapsed * 2.1) * 0.08;
    ticketPivot.rotation.y = THREE.MathUtils.lerp(
      ticketPivot.rotation.y,
      flipAngle + pointerX * 0.24,
      Math.min(1, dt * 8)
    );
    ticketPivot.rotation.x = THREE.MathUtils.lerp(
      ticketPivot.rotation.x,
      -pointerY * 0.14 + Math.sin(elapsed * 1.4) * 0.03,
      Math.min(1, dt * 8)
    );

    ticketGlow.position.x = 0.55 + Math.sin(elapsed * 1.6) * 1.6;
    motes.position.y = Math.sin(elapsed * 0.6) * 0.15;
    siddhi.update(dt, elapsed, false);
  }

  return {
    group,
    ticketMesh,
    atmosphere: {
      skyTop: new THREE.Color('#ff9d6c'),
      skyBottom: new THREE.Color('#fff2cc'),
      fogColor: new THREE.Color('#ffdca8'),
      sunColor: new THREE.Color('#ffe09e'),
      sunIntensity: 2.15,
      sunPos: new THREE.Vector3(8, 9, -8),
      ambientColor: new THREE.Color('#fff0d6'),
      ambientIntensity: 1.05,
    },
    cameraPreset: {
      position: new THREE.Vector3(0.45, 2.45, 5.95),
      target: new THREE.Vector3(0.2, 2.0, 0.9),
    },
    flipTicket,
    setPointer,
    handlePointerHit,
    getInteractiveObjects,
    onEnter,
    update,
  };
}
