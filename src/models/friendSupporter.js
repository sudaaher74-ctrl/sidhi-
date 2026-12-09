import * as THREE from 'three';
import { createThoughtCloud3D } from './props.js';

/**
 * Stylized Pixar-style 3D Best Friend / Supporter character ("Team Siddhi"!)
 * Stands on the sidelines at the Practice Ground & Assam Nationals Arena,
 * clapping, jumping, waving a golden "GO SIDDHI!" pennant, and popping up
 * cheerful 3D bubbles every time Siddhi shoots an arrow!
 */
export function createFriendSupporter() {
  const root = new THREE.Group();
  root.name = 'FriendSupporter';

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xdfa67b, roughness: 0.56 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e1614, roughness: 0.44 });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x162d5e, roughness: 0.52 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.28,
    metalness: 0.65,
  });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45 });

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 24),
    new THREE.MeshBasicMaterial({
      color: 0x091020,
      transparent: true,
      opacity: 0.25,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  root.add(shadow);

  // Hips root (bounces when cheering!)
  const hips = new THREE.Group();
  hips.position.y = 0.86;
  root.add(hips);

  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.2, 16), pantsMat);
  pelvis.castShadow = true;
  hips.add(pelvis);

  // Legs
  function makeLeg(side) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.11, -0.06, 0);

    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.28, 8, 12), pantsMat);
    thigh.position.y = -0.2;
    thigh.castShadow = true;
    leg.add(thigh);

    const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.28, 8, 12), pantsMat);
    shin.position.y = -0.52;
    shin.castShadow = true;
    leg.add(shin);

    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.23), whiteMat);
    shoe.position.set(0, -0.74, 0.035);
    leg.add(shoe);

    return leg;
  }

  const leftLeg = makeLeg(1);
  const rightLeg = makeLeg(-1);
  hips.add(leftLeg, rightLeg);

  // Torso (Sporty Navy & Gold "TEAM SIDDHI" Supporter Hoodie!)
  const torso = new THREE.Group();
  torso.position.y = 0.12;
  hips.add(torso);

  const bodyMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.165, 0.5, 20), jacketMat);
  bodyMesh.position.y = 0.25;
  bodyMesh.scale.set(1, 1, 0.85);
  bodyMesh.castShadow = true;
  torso.add(bodyMesh);

  // Gold chest stripe
  const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.203, 0.198, 0.09, 20), goldMat);
  stripe.position.y = 0.3;
  stripe.scale.set(1, 1, 0.86);
  torso.add(stripe);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.072, 0.11, 12), skinMat);
  neck.position.y = 0.54;
  torso.add(neck);

  // Head + warm cheering smile + styled hair
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.74;
  torso.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 22, 22), skinMat);
  head.scale.set(0.96, 1.03, 0.96);
  head.castShadow = true;
  headGroup.add(head);

  const eyeW = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
  const iris = new THREE.MeshStandardMaterial({ color: 0x221510, roughness: 0.1 });
  [-1, 1].forEach((side) => {
    const eg = new THREE.Group();
    eg.position.set(side * 0.078, 0.018, 0.186);
    eg.rotation.y = side * 0.22;
    const sc = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 12), eyeW);
    sc.scale.set(1, 1.08, 0.55);
    eg.add(sc);
    const ir = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 10), iris);
    ir.position.set(0, 0, 0.015);
    ir.scale.set(1, 1.08, 0.55);
    eg.add(ir);
    headGroup.add(eg);
  });

  // Big cheerful smile
  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.062, -0.068, 0.186),
    new THREE.Vector3(0, -0.098, 0.205),
    new THREE.Vector3(0.062, -0.068, 0.186),
  ]);
  const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 12, 0.01, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x9f3b3b, roughness: 0.45 })
  );
  headGroup.add(smile);

  // Styled short textured hair
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.236, 20, 20, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCap.position.set(0, 0.03, -0.02);
  hairCap.rotation.x = -0.25;
  headGroup.add(hairCap);

  const hairQuiff = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.16, 8, 12), hairMat);
  hairQuiff.position.set(0.02, 0.19, 0.11);
  hairQuiff.rotation.set(0.35, 0.15, 1.25);
  headGroup.add(hairQuiff);

  // Arms
  function makeArm(side) {
    const sh = new THREE.Group();
    sh.position.set(side * 0.23, 0.43, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.15, 8, 12), jacketMat);
    sleeve.position.y = -0.08;
    sleeve.castShadow = true;
    sh.add(sleeve);

    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    sh.add(elbow);

    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.2, 8, 12), jacketMat);
    fore.position.y = -0.11;
    elbow.add(fore);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), skinMat);
    hand.position.y = -0.24;
    elbow.add(hand);

    return { sh, elbow, hand };
  }

  const leftArm = makeArm(1);
  const rightArm = makeArm(-1);
  torso.add(leftArm.sh, rightArm.sh);

  // Golden "GO SIDDHI!" Mini Supporter Pennant Flag in his right hand!
  const flagGroup = new THREE.Group();
  flagGroup.position.set(0, -0.24, 0.02);
  const stick = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.012, 0.62, 8),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.5 })
  );
  stick.position.y = 0.26;
  flagGroup.add(stick);

  const pennantShape = new THREE.Shape();
  pennantShape.moveTo(0, 0);
  pennantShape.lineTo(0.42, -0.11);
  pennantShape.lineTo(0, -0.22);
  pennantShape.closePath();
  const pennant = new THREE.Mesh(
    new THREE.ShapeGeometry(pennantShape),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, side: THREE.DoubleSide, roughness: 0.45 })
  );
  pennant.position.set(0, 0.56, 0);
  flagGroup.add(pennant);
  rightArm.elbow.add(flagGroup);

  // Cheer bubbles that pop up when Siddhi shoots!
  const cheerMessages = [
    'YESSS SIDDHI! 🎯🔥',
    'PURE GOLD! 🏆',
    'UNSTOPPABLE! 🏹✨',
    'GO SIDDHI!! 👏💛',
  ];
  const cheerSprites = cheerMessages.map((msg) => {
    const sp = createThoughtCloud3D(msg, 'champion', 0.72);
    sp.position.set(0, 2.45, 0);
    sp.visible = false;
    root.add(sp);
    return sp;
  });

  let cheerTimer = 0;
  let activeCheerIdx = 0;

  function cheer(duration = 2.6, customIndex = null) {
    cheerTimer = duration;
    cheerSprites.forEach((s) => (s.visible = false));
    activeCheerIdx =
      customIndex !== null ? customIndex % cheerSprites.length : (activeCheerIdx + 1) % cheerSprites.length;
    cheerSprites[activeCheerIdx].visible = true;
  }

  function update(dt, elapsed) {
    const smooth = Math.min(1, dt * 11);
    const isCheering = cheerTimer > 0;
    if (isCheering) {
      cheerTimer = Math.max(0, cheerTimer - dt);
      if (cheerTimer === 0) {
        cheerSprites.forEach((s) => (s.visible = false));
      }
    }

    let hipsY = 0.86 + Math.sin(elapsed * 2.2) * 0.012;
    let lShZ = 0.14;
    let rShZ = -0.14;
    let lShX = 0.08;
    let rShX = -0.15;
    let lElX = -0.35;
    let rElX = -0.45;
    let headX = 0;

    if (isCheering) {
      const jump = Math.abs(Math.sin(elapsed * 10.5));
      hipsY = 0.86 + jump * 0.28;
      // Both arms raised high waving the "GO SIDDHI!" flag & cheering!
      lShZ = 2.5 + Math.sin(elapsed * 14) * 0.28;
      rShZ = -2.5 - Math.cos(elapsed * 14) * 0.28;
      lShX = -0.2;
      rShX = -0.2;
      lElX = -0.25;
      rElX = -0.25;
      headX = -0.14;
      cheerSprites[activeCheerIdx].position.y = 2.55 + Math.sin(elapsed * 6) * 0.08;
    }

    hips.position.y = THREE.MathUtils.lerp(hips.position.y, hipsY, smooth);
    headGroup.rotation.x = THREE.MathUtils.lerp(headGroup.rotation.x, headX, smooth);
    leftArm.sh.rotation.z = THREE.MathUtils.lerp(leftArm.sh.rotation.z, lShZ, smooth);
    rightArm.sh.rotation.z = THREE.MathUtils.lerp(rightArm.sh.rotation.z, rShZ, smooth);
    leftArm.sh.rotation.x = THREE.MathUtils.lerp(leftArm.sh.rotation.x, lShX, smooth);
    rightArm.sh.rotation.x = THREE.MathUtils.lerp(rightArm.sh.rotation.x, rShX, smooth);
    leftArm.elbow.rotation.x = THREE.MathUtils.lerp(leftArm.elbow.rotation.x, lElX, smooth);
    rightArm.elbow.rotation.x = THREE.MathUtils.lerp(rightArm.elbow.rotation.x, rElX, smooth);
  }

  return {
    root,
    cheer,
    update,
  };
}
