import * as THREE from 'three';

/**
 * Heartwarming Pixar-style 3D Mom character in a traditional saffron-maroon Indian Saree!
 * Features:
 *   - Elegant draped saree & golden pallu border, warm gentle smile, bindi, braided bun with gajra flowers
 *   - Holding a small brass katori (dahi-shakkar good-luck curd & sugar bowl!)
 *   - Animated gentle blessing gesture (raising right hand with soft golden blessing sparkles!)
 */
export function createMomCharacter() {
  const root = new THREE.Group();
  root.name = 'SiddhiMom';

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xe3ac84, roughness: 0.56 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1d1412, roughness: 0.44 });
  const sareeMainMat = new THREE.MeshStandardMaterial({ color: 0xc2354a, roughness: 0.62 });
  const sareeGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf5be41,
    roughness: 0.32,
    metalness: 0.58,
  });
  const blouseMat = new THREE.MeshStandardMaterial({ color: 0x881337, roughness: 0.58 });

  // Soft ground shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 24),
    new THREE.MeshBasicMaterial({
      color: 0x091020,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  root.add(shadow);

  // Flowing pleated saree skirt
  const skirt = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.32, 0.94, 22),
    sareeMainMat
  );
  skirt.position.y = 0.48;
  skirt.castShadow = true;
  root.add(skirt);

  // Golden zari border at hem of saree
  const hemBorder = new THREE.Mesh(
    new THREE.CylinderGeometry(0.31, 0.325, 0.1, 22),
    sareeGoldMat
  );
  hemBorder.position.y = 0.07;
  root.add(hemBorder);

  // Upper body / blouse
  const torso = new THREE.Group();
  torso.position.y = 0.96;
  root.add(torso);

  const blouse = new THREE.Mesh(
    new THREE.CylinderGeometry(0.185, 0.165, 0.44, 20),
    blouseMat
  );
  blouse.position.y = 0.22;
  blouse.scale.set(1, 1, 0.86);
  blouse.castShadow = true;
  torso.add(blouse);

  // Diagonal draped saree pallu sash across torso
  const pallu = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.48, 0.34),
    sareeMainMat
  );
  pallu.position.set(0.03, 0.22, 0.02);
  pallu.rotation.z = 0.34;
  pallu.scale.set(0.52, 1.0, 0.96);
  torso.add(pallu);

  const palluGold = new THREE.Mesh(
    new THREE.BoxGeometry(0.06, 0.5, 0.35),
    sareeGoldMat
  );
  palluGold.position.set(-0.07, 0.22, 0.025);
  palluGold.rotation.z = 0.34;
  torso.add(palluGold);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.072, 0.11, 14), skinMat);
  neck.position.y = 0.49;
  torso.add(neck);

  // Traditional gold necklace
  const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.015, 8, 18), sareeGoldMat);
  necklace.rotation.x = Math.PI / 2 + 0.25;
  necklace.position.set(0, 0.43, 0.02);
  torso.add(necklace);

  // Head + warm loving smile + bindi + hair bun with jasmine gajra!
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.69;
  torso.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.215, 22, 22), skinMat);
  head.scale.set(0.95, 1.02, 0.96);
  head.castShadow = true;
  headGroup.add(head);

  // Traditional red bindi
  const bindi = new THREE.Mesh(
    new THREE.CircleGeometry(0.017, 12),
    new THREE.MeshBasicMaterial({ color: 0xdc2626 })
  );
  bindi.position.set(0, 0.062, 0.205);
  headGroup.add(bindi);

  // Expressive warm eyes
  const eyeW = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
  const iris = new THREE.MeshStandardMaterial({ color: 0x261510, roughness: 0.12 });
  [-1, 1].forEach((side) => {
    const eg = new THREE.Group();
    eg.position.set(side * 0.076, 0.014, 0.184);
    eg.rotation.y = side * 0.22;
    const sc = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), eyeW);
    sc.scale.set(1, 1.05, 0.55);
    eg.add(sc);
    const ir = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), iris);
    ir.position.set(0, 0, 0.014);
    ir.scale.set(1, 1.05, 0.55);
    eg.add(ir);
    headGroup.add(eg);
  });

  // Loving smile
  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.056, -0.072, 0.184),
    new THREE.Vector3(0, -0.094, 0.2),
    new THREE.Vector3(0.056, -0.072, 0.184),
  ]);
  const smile = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 12, 0.009, 8, false),
    new THREE.MeshStandardMaterial({ color: 0x9f3b3b, roughness: 0.45 })
  );
  headGroup.add(smile);

  // Hair cap + traditional low bun with white jasmine gajra garland!
  const hairCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.23, 22, 22, 0, Math.PI * 2, 0, Math.PI * 0.66),
    hairMat
  );
  hairCap.position.set(0, 0.02, -0.02);
  hairCap.rotation.x = -0.3;
  headGroup.add(hairCap);

  const bun = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 14), hairMat);
  bun.position.set(0, -0.04, -0.22);
  headGroup.add(bun);

  const gajra = new THREE.Mesh(
    new THREE.TorusGeometry(0.095, 0.024, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.7 })
  );
  gajra.position.set(0, -0.04, -0.18);
  headGroup.add(gajra);

  // Arms (left arm holds brass dahi-shakkar bowl; right arm raises for blessing!)
  function makeArm(side) {
    const sh = new THREE.Group();
    sh.position.set(side * 0.22, 0.39, 0);

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.062, 0.12, 8, 12), blouseMat);
    sleeve.position.y = -0.06;
    sh.add(sleeve);

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.17, 8, 12), skinMat);
    upper.position.y = -0.2;
    sh.add(upper);

    const elbow = new THREE.Group();
    elbow.position.y = -0.3;
    sh.add(elbow);

    const fore = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.2, 8, 12), skinMat);
    fore.position.y = -0.12;
    elbow.add(fore);

    // Gold bangles
    const bangle = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.01, 8, 14), sareeGoldMat);
    bangle.rotation.x = Math.PI / 2;
    bangle.position.y = -0.21;
    elbow.add(bangle);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), skinMat);
    hand.position.y = -0.25;
    elbow.add(hand);

    return { sh, elbow };
  }

  const leftArm = makeArm(1);
  const rightArm = makeArm(-1);
  torso.add(leftArm.sh, rightArm.sh);

  // Brass dahi-shakkar (good-luck curd & sugar) katori bowl in Mom's left hand!
  const katori = new THREE.Group();
  katori.position.set(0, -0.25, 0.06);
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.048, 0.06, 14),
    sareeGoldMat
  );
  katori.add(bowl);
  const dahi = new THREE.Mesh(
    new THREE.CircleGeometry(0.068, 14),
    new THREE.MeshStandardMaterial({ color: 0xfffef5, roughness: 0.4 })
  );
  dahi.rotation.x = -Math.PI / 2;
  dahi.position.y = 0.032;
  katori.add(dahi);
  leftArm.elbow.add(katori);

  let blessingActive = false;

  function setBlessing(active) {
    blessingActive = active;
  }

  function update(dt, elapsed) {
    const smooth = Math.min(1, dt * 6);
    torso.position.y = 0.96 + Math.sin(elapsed * 2.0) * 0.01;
    headGroup.rotation.x = THREE.MathUtils.lerp(
      headGroup.rotation.x,
      blessingActive ? 0.14 : Math.sin(elapsed * 1.2) * 0.04,
      smooth
    );

    // Left arm comfortably holds dahi-shakkar bowl forward
    leftArm.sh.rotation.x = THREE.MathUtils.lerp(leftArm.sh.rotation.x, -0.52, smooth);
    leftArm.elbow.rotation.x = THREE.MathUtils.lerp(leftArm.elbow.rotation.x, -0.82, smooth);

    // Right arm gently extends forward & slightly raised in a warm blessing (Aashirwad)
    const targetRightShX = blessingActive ? -1.12 : -0.22;
    const targetRightElX = blessingActive ? -0.35 + Math.sin(elapsed * 3.5) * 0.08 : -0.35;
    rightArm.sh.rotation.x = THREE.MathUtils.lerp(rightArm.sh.rotation.x, targetRightShX, smooth);
    rightArm.elbow.rotation.x = THREE.MathUtils.lerp(
      rightArm.elbow.rotation.x,
      targetRightElX,
      smooth
    );
  }

  return {
    root,
    setBlessing,
    update,
  };
}
