"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "../lib/i18n";
import { Model3D, modelSrc } from "../lib/models";
import { CloseIcon } from "./icons";

type Status = "loading" | "ready" | "error";

export default function PartViewer({ model, onClose }: { model: Model3D; onClose: () => void }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("loading");
  const { t } = useLang();
  const src = modelSrc(model.id);
  const fromTop = model.view === "top";

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let cleanup = () => {};

    // three.js pesa: solo se descarga cuando alguien abre el visor.
    (async () => {
      const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/addons/controls/OrbitControls.js"),
        import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/environments/RoomEnvironment.js"),
      ]);
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(2, 3, 4);
      scene.add(key);

      const camera = new THREE.PerspectiveCamera(32, 1, 0.001, 10);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.enablePan = false;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.6;
      controls.addEventListener("start", () => {
        controls.autoRotate = false;
      });

      const resize = () => {
        const { clientWidth: width, clientHeight: height } = mount;
        if (!width || !height) return;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      const observer = new ResizeObserver(resize);
      observer.observe(mount);
      resize();

      cleanup = () => {
        observer.disconnect();
        renderer.setAnimationLoop(null);
        controls.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };

      try {
        const gltf = await new GLTFLoader().loadAsync(src);
        if (disposed) return;
        scene.add(gltf.scene);

        // Encuadra la pieza completa, vista un poco desde arriba y de lado.
        const sphere = new THREE.Box3().setFromObject(gltf.scene).getBoundingSphere(new THREE.Sphere());
        const fov = THREE.MathUtils.degToRad(Math.min(camera.fov, camera.fov * camera.aspect));
        const distance = (sphere.radius / Math.sin(fov / 2)) * 1.05;
        controls.target.copy(sphere.center);
        camera.position.copy(sphere.center).add((fromTop ? new THREE.Vector3(0.4, 1, 0.8) : new THREE.Vector3(0.45, 0.35, 1)).normalize().multiplyScalar(distance));
        controls.minDistance = sphere.radius * 0.35;
        controls.maxDistance = distance * 1.6;
        controls.update();

        renderer.setAnimationLoop(() => {
          controls.update();
          renderer.render(scene, camera);
        });
        setStatus("ready");
      } catch {
        if (!disposed) setStatus("error");
      }
    })().catch(() => {
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src, fromTop]);

  return (
    <div className="ap-viewer-layer">
      <button type="button" className="ap-sheet-scrim" aria-label={t("Cerrar")} onClick={onClose} />
      <section className="ap-viewer" role="dialog" aria-modal="true" aria-label={t("{nombre} en 3D", { nombre: model.name })}>
        <header className="ap-viewer-head">
          <span className="ap-eyebrow-strong">{t("Vista 3D")}</span>
          <h2>{model.name}</h2>
          <button type="button" className="ap-icon-button" onClick={onClose} aria-label={t("Cerrar")}>
            <CloseIcon />
          </button>
        </header>
        <div className="ap-viewer-body">
          <div className="ap-viewer-canvas" ref={mountRef}>
            {status === "loading" && <p className="ap-viewer-status">{t("Cargando modelo…")}</p>}
            {status === "error" && <p className="ap-viewer-status">{t("No se pudo cargar el modelo 3D.")}</p>}
            {status === "ready" && <p className="ap-viewer-hint">{t("Gira arrastrando · acerca con pellizco o rueda")}</p>}
          </div>
          <ul className="ap-viewer-notes">
            {model.notes.map((note) => (
              <li key={note.title}>
                <b>{note.title}</b>
                <span>{note.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
