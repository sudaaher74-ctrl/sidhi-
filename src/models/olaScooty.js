import * as THREE from 'three';

/**
 * Stylized Pixar-charm 3D OLA Electric S1 Scooter!
 * Features:
 *   - Iconic smooth curved Ola S1 silhouette in glossy mint-teal / midnight-pearl finish
 *   - Signature twin-pod horizontal LED halo headlamp (glows warmly at dusk & dawn!)
 *   - Smart handlebar touchscreen dashboard with glowing green "HYPER • ECO" display
 *   - Comfortable sculpted seat, wide flat footboard (carrying Siddhi's packed archery case!),
 *     rear grab rail, sleek LED tailbar, spinning front & rear wheels, and subtle electric glow.
 *
 * Oriented facing +Z (front wheel at +Z, rear wheel at -Z).
 */
export function createOlaElectricScooty(bodyColor = 0x16a39a) {
  const scooty = new THREE.Group();
  scooty.name = 'OlaElectricScooty';

  const bodyMat = new THREE.MeshStandardMaterial({
    color: bodyColor, // Signature Ola Porcelain/Mint-Teal electric vibe!
    roughness: 0.22,
    metalness: 0.32,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x181c26,
    roughness: 0.52,
    metalness: 0.25,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xdbe4f0,
    roughness: 0.28,
    metalness: 0.72,
  });
  const tireMat = new THREE.MeshStandardMaterial({
    color: 0x111318,
    roughness: 0.82,
  });

  // Ground contact shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 24),
    new THREE.MeshBasicMaterial({
      color: 0x091020,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.scale.set(0.62, 1.35, 1);
  shadow.position.y = 0.015;
  scooty.add(shadow);

  // Wheel factory (rotates around X axis as scooty moves forward along +Z)
  const wheels = [];
  function makeWheel(zPos) {
    const wGroup = new THREE.Group();
    wGroup.position.set(0, 0.27, zPos);

    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.078, 12, 24), tireMat);
    tire.rotation.y = Math.PI / 2;
    tire.castShadow = true;
    wGroup.add(tire);

    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.11, 16), silverMat);
    rim.rotation.z = Math.PI / 2;
    wGroup.add(rim);

    // Spokes so wheel spin is clearly visible!
    for (let i = 0; i < 3; i++) {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.26, 0.025), trimMat);
      sp.rotation.x = (i * Math.PI) / 3;
      wGroup.add(sp);
    }

    scooty.add(wGroup);
    wheels.push(wGroup);
    return wGroup;
  }

  makeWheel(0.76);  // Front wheel
  makeWheel(-0.68); // Rear wheel

  // Flat floorboard chassis (signature spacious Ola electric deck)
  const floorboard = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 1.18), trimMat);
  floorboard.position.set(0, 0.34, 0.04);
  floorboard.castShadow = true;
  scooty.add(floorboard);

  // Side lower fairings
  [-0.28, 0.28].forEach((sx) => {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.15, 1.1), bodyMat);
    skirt.position.set(sx, 0.35, 0.02);
    scooty.add(skirt);
  });

  // Sculpted rounded Rear Body (iconic smooth curved Ola S1 teardrop tail!)
  const rearBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.29, 0.56, 12, 18), bodyMat);
  rearBody.rotation.x = Math.PI / 2;
  rearBody.scale.set(1.06, 1.0, 0.96);
  rearBody.position.set(0, 0.62, -0.52);
  rearBody.castShadow = true;
  scooty.add(rearBody);

  // Plush matte-black contoured seat
  const seat = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.56, 10, 16), trimMat);
  seat.rotation.x = Math.PI / 2;
  seat.scale.set(1.08, 1.0, 0.52);
  seat.position.set(0, 0.91, -0.44);
  seat.castShadow = true;
  scooty.add(seat);

  // Iconic sleek rear grab handle + glowing crimson LED tail bar
  const grabRail = new THREE.Mesh(
    new THREE.TorusGeometry(0.22, 0.028, 8, 18, Math.PI),
    trimMat
  );
  grabRail.rotation.x = Math.PI / 2;
  grabRail.rotation.z = Math.PI;
  grabRail.position.set(0, 0.89, -0.84);
  scooty.add(grabRail);

  const tailLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.055, 0.04),
    new THREE.MeshStandardMaterial({
      color: 0xff2d46,
      emissive: 0xef4444,
      emissiveIntensity: 2.2,
    })
  );
  tailLight.position.set(0, 0.74, -0.96);
  scooty.add(tailLight);

  // Front Curved Apron Shield (iconic clean Ola front panel)
  const frontShield = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.52, 12, 18), bodyMat);
  frontShield.scale.set(1.02, 1.0, 0.58);
  frontShield.position.set(0, 0.72, 0.62);
  frontShield.rotation.x = -0.22;
  frontShield.castShadow = true;
  scooty.add(frontShield);

  // Front mudguard fender
  const fender = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 0.16, 14, 1, true, -0.9, 1.8),
    bodyMat
  );
  fender.rotation.z = Math.PI / 2;
  fender.position.set(0, 0.34, 0.76);
  scooty.add(fender);

  // Steering stem + Handlebar Cowling + Iconic Twin-Pod Ola LED Halo Headlamp!
  const steerGroup = new THREE.Group();
  steerGroup.position.set(0, 1.14, 0.5);
  scooty.add(steerGroup);

  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.2, 0.24), bodyMat);
  cowl.castShadow = true;
  steerGroup.add(cowl);

  // Iconic Ola S1 smiling oblong halo LED ring + dual glowing projector pods!
  const lampBezel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.125, 0.04), trimMat);
  lampBezel.position.set(0, 0.0, 0.12);
  steerGroup.add(lampBezel);

  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xe0f7ff,
    emissiveIntensity: 2.6,
  });
  [-0.07, 0.07].forEach((lx) => {
    const pod = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), haloMat);
    pod.position.set(lx, 0, 0.138);
    pod.scale.set(1, 0.9, 0.5);
    steerGroup.add(pod);
  });

  // Glowing electric headlamp light beam cone
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xdff6ff,
    transparent: true,
    opacity: 0.18,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const headBeam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 5.2, 16, 1, true), beamMat);
  headBeam.rotation.x = -Math.PI / 2 - 0.14;
  headBeam.position.set(0, -0.35, 2.75);
  steerGroup.add(headBeam);

  const headLight = new THREE.PointLight(0xe0f7ff, 2.4, 9);
  headLight.position.set(0, 0.05, 1.4);
  steerGroup.add(headLight);

  // Glowing Ola Smart Touchscreen Display facing rider (-Z)
  const dashScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.22, 0.12),
    new THREE.MeshBasicMaterial({ color: 0x10b981 })
  );
  dashScreen.rotation.y = Math.PI;
  dashScreen.rotation.x = 0.45;
  dashScreen.position.set(0, 0.09, -0.1);
  steerGroup.add(dashScreen);

  // Handlebars + Grips + Side Mirrors
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 10), silverMat);
  handleBar.rotation.z = Math.PI / 2;
  steerGroup.add(handleBar);

  [-0.35, 0.35].forEach((side) => {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 10), trimMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.set(side, 0, 0);
    steerGroup.add(grip);

    // Mirror stalk + glossy mirror
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.22, 8), trimMat);
    stalk.position.set(side * 0.65, 0.14, 0.02);
    stalk.rotation.z = side > 0 ? -0.35 : 0.35;
    steerGroup.add(stalk);

    const mirror = new THREE.Mesh(new THREE.SphereGeometry(0.065, 12, 12), trimMat);
    mirror.scale.set(1.25, 0.82, 0.4);
    mirror.position.set(side * 0.78, 0.24, 0.02);
    steerGroup.add(mirror);
  });

  // Tiny "OLA" electric green badge plate on front apron
  const badgeCanvas = document.createElement('canvas');
  badgeCanvas.width = 128;
  badgeCanvas.height = 64;
  const ctx = badgeCanvas.getContext('2d');
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 128, 64);
  ctx.fillStyle = '#34d399';
  ctx.font = '900 32px "Outfit", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OLA', 64, 42);
  const badgeTex = new THREE.CanvasTexture(badgeCanvas);
  badgeTex.colorSpace = THREE.SRGBColorSpace;
  const plate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.12),
    new THREE.MeshBasicMaterial({ map: badgeTex })
  );
  plate.position.set(0, 0.72, 0.78);
  plate.rotation.x = -0.22;
  scooty.add(plate);

  // Mini archery hard-case strapped cleanly on the rear/footboard!
  const strappedCase = new THREE.Group();
  strappedCase.position.set(0, 0.56, 0.26);
  const caseBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.18, 0.32),
    new THREE.MeshStandardMaterial({ color: 0x162952, roughness: 0.38, metalness: 0.3 })
  );
  caseBox.castShadow = true;
  strappedCase.add(caseBox);
  const caseGold = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.035, 0.34),
    new THREE.MeshStandardMaterial({ color: 0xf5be41, roughness: 0.3, metalness: 0.75 })
  );
  strappedCase.add(caseGold);
  scooty.add(strappedCase);

  // Anchor group where Siddhi sits cleanly on the scooter seat!
  const riderSeatMount = new THREE.Group();
  riderSeatMount.position.set(0, 0.42, -0.34);
  scooty.add(riderSeatMount);

  function setNightGlow(nightAmount = 0) {
    const n = THREE.MathUtils.clamp(nightAmount, 0, 1);
    beamMat.opacity = 0.08 + n * 0.28;
    headLight.intensity = 1.4 + n * 4.5;
  }

  function spinWheels(deltaAngle) {
    wheels.forEach((w) => {
      w.rotation.x += deltaAngle;
    });
  }

  return {
    group: scooty,
    steerGroup,
    riderSeatMount,
    strappedCase,
    setNightGlow,
    spinWheels,
  };
}
