import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export default class Weapon extends THREE.Group {
    constructor(camera, raycaster) {
        super();
        this.camera = camera;
        this.raycaster = raycaster;
        this.material = new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.7, roughness: 0.35 });
        this.muzzle = new THREE.Object3D();

        this.add(this.muzzle);

        this.tracers = [];

        this.load();
    }

    shoot(targets) {
        const hits = this.raycaster.shootRay(targets);

        const hit = hits.length > 0 ? hits[0] : null;

        const start = new THREE.Vector3();
        this.muzzle.getWorldPosition(start);

        const end = hit ? hit.point.clone() : start.clone().add(this.raycaster.ray.direction.clone().multiplyScalar(50));

        this.createTracer(start, end);

        return hit;
    }

    createTracer(start, end) {
        const geometry = new THREE.BufferGeometry().setFromPoints([
            start,
            end
        ]);

        const material = new THREE.LineBasicMaterial({ color: 0xffffff });

        const line = new THREE.Line(geometry, material);

        this.camera.parent.add(line);

        this.tracers.push({
            line,
            geometry,
            material,
            createdAt: performance.now(),
            lifetime: 70
        });
    }

    update() {
        const now = performance.now();

        this.tracers = this.tracers.filter(tracer => {
            if (now - tracer.createdAt >= tracer.lifetime) {
                tracer.line.removeFromParent();
                tracer.geometry.dispose();
                tracer.material.dispose();

                return false;
            }

            return true;
        });
    }

    load() {
        const loader = new GLTFLoader();
        loader.load("/weapon.glb", (gltf) => {
            const model = gltf.scene;
            
            model.traverse((child) => {
                if (child.isMesh) {
                    child.material = this.material;
                }
            });
    
            model.scale.setScalar(0.5);
            model.position.set(0.6, -0.6, -0.7);
            model.rotation.y = THREE.MathUtils.degToRad(90);
            this.muzzle.position.set(1, 0.357, 0);
            model.add(this.muzzle);

            this.add(model);
        }, undefined, (error) => {
                console.error("Error loading model:", error);
            }
        )
    }

    cleanUp() {
        this.material.dispose();

        for (const tracer of this.tracers) {
            tracer.line.removeFromParent();
            tracer.geometry.dispose();
            tracer.material.dispose();
        }

        this.tracers = [];
    }
}