AOS.init({ duration: 1000, once: true });
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#bg'), antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
camera.position.setZ(30);

// Add 3D Geometric Floating Shapes for a gaming look
const group = new THREE.Group();
const material = new THREE.MeshBasicMaterial({ color: 0xff4b2b, wireframe: true, transparent: true, opacity: 0.15 });

for (let i = 0; i < 20; i++) {
    const geo = new THREE.OctahedronGeometry(Math.random() * 5);
    const mesh = new THREE.Mesh(geo, material);
    mesh.position.set(THREE.MathUtils.randFloatSpread(100), THREE.MathUtils.randFloatSpread(100), THREE.MathUtils.randFloatSpread(100));
    mesh.rotation.set(Math.random(), Math.random(), Math.random());
    group.add(mesh);
}
scene.add(group);

// Particles
const pGeo = new THREE.BufferGeometry();
const pVerts = [];
for (let i = 0; i < 3000; i++) { pVerts.push(THREE.MathUtils.randFloatSpread(150), THREE.MathUtils.randFloatSpread(150), THREE.MathUtils.randFloatSpread(150)); }
pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pVerts, 3));
const pMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.1, transparent: true, opacity: 0.5 });
const points = new THREE.Points(pGeo, pMat);
scene.add(points);

function animate() {
    requestAnimationFrame(animate);
    group.rotation.y += 0.002;
    points.rotation.y += 0.001;
    renderer.render(scene, camera);
}
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
animate();