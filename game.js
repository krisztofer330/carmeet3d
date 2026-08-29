import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x20242b);

const camera = new THREE.PerspectiveCamera(
  60,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const light1 = new THREE.HemisphereLight(0xffffff, 0x444444, 2);
scene.add(light1);

const light2 = new THREE.DirectionalLight(0xffffff, 2);
light2.position.set(5, 10, 7);
scene.add(light2);

// Talaj
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(100, 100),
  new THREE.MeshStandardMaterial({ color: 0x555555 })
);

ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Egyszerű tesztautó
const car = new THREE.Group();

const body = new THREE.Mesh(
  new THREE.BoxGeometry(4, 1, 7),
  new THREE.MeshStandardMaterial({ color: 0xff0000 })
);
body.position.y = 1;
car.add(body);

const cabin = new THREE.Mesh(
  new THREE.BoxGeometry(3, 1.2, 3),
  new THREE.MeshStandardMaterial({ color: 0x111111 })
);
cabin.position.set(0, 2, 0);
car.add(cabin);

const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x050505 });

for (const x of [-2, 2]) {
  for (const z of [-2.3, 2.3]) {
    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.7, 0.7, 0.5, 20),
      wheelMaterial
    );

    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(x, 0.7, z);

    car.add(wheel);
  }
}

scene.add(car);

camera.position.set(0, 6, 12);
camera.lookAt(car.position);

const keys = {};

window.addEventListener("keydown", e => {
  keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", e => {
  keys[e.key.toLowerCase()] = false;
});

let angle = 0;

function animate() {
  requestAnimationFrame(animate);

  if (keys["w"]) {
    car.position.x -= Math.sin(angle) * 0.12;
    car.position.z -= Math.cos(angle) * 0.12;
  }

  if (keys["s"]) {
    car.position.x += Math.sin(angle) * 0.08;
    car.position.z += Math.cos(angle) * 0.08;
  }

  if (keys["a"]) {
    angle += 0.03;
  }

  if (keys["d"]) {
    angle -= 0.03;
  }

  car.rotation.y = angle;

  const camX = car.position.x + Math.sin(angle) * 12;
  const camZ = car.position.z + Math.cos(angle) * 12;

  camera.position.lerp(
    new THREE.Vector3(camX, 6, camZ),
    0.08
  );

  camera.lookAt(car.position.x, 1, car.position.z);

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );
});
