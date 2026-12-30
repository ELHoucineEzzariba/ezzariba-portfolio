"use client";

import { useEffect, useRef, useState } from "react";
import type * as Three from "three";
import { ringBilder } from "@/data/projects";

const VERTEX = `varying vec2 vUv; varying float vTiefe;
void main(){ vUv = uv; vec4 p = modelMatrix * vec4(position,1.); vTiefe = p.z; gl_Position = projectionMatrix * viewMatrix * p; }`;

/** Bild deckend einpassen, Ecken runden, hinten abdunkeln und nie spiegelverkehrt zeigen. */
const FRAGMENT = `uniform sampler2D uBild; uniform float uBildVerh, uVerh, uRadius, uHell, uDa; varying vec2 vUv; varying float vTiefe;
void main(){
  vec2 uv = gl_FrontFacing ? vUv : vec2(1.-vUv.x, vUv.y);
  vec2 q = abs(vUv-.5)*vec2(uVerh,1.)-vec2(uVerh,1.)*.5+.055;
  float d = length(max(q,0.))+min(max(q.x,q.y),0.)-.055;
  float a = (1.-smoothstep(-fwidth(d),fwidth(d),d))*uDa;
  if(a<.01) discard;
  vec2 s = uBildVerh>uVerh ? vec2(uVerh/uBildVerh,1.) : vec2(1.,uBildVerh/uVerh);
  vec3 c = texture2D(uBild,(uv-.5)*s+vec2(.5,1.-.5*s.y)).rgb;
  float nah = smoothstep(-uRadius,uRadius*.55,vTiefe);
  gl_FragColor = vec4(mix(vec3(.043,.043,.047),c,mix(.16,1.,nah)*uHell),a);
}`;

type Props = { ansehen: string; onBereit: () => void };

/**
 * Projektbildschirme kreisen um den Namen, davor und dahinter. Eine Welteinheit
 * entspricht einem Pixel, damit der Name exakt auf der echten Überschrift liegt.
 */
export function Ring({ ansehen, onBereit }: Props) {
  const halter = useRef<HTMLDivElement>(null);
  const schild = useRef<HTMLDivElement>(null);
  const bereit = useRef(onBereit);
  const [name, setName] = useState("");

  useEffect(() => {
    let weg = false;
    let aufraeumen = () => {};

    async function starte(box: HTMLDivElement, h1: HTMLHeadingElement) {
      const T = await import("three");
      await document.fonts.ready;
      if (weg) return;
      let renderer: Three.WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      } catch {
        return; // Ohne WebGL bleibt die normale Überschrift stehen
      }
      const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const dichte = Math.min(devicePixelRatio, 2);
      renderer.outputColorSpace = T.LinearSRGBColorSpace;
      renderer.setPixelRatio(dichte);
      box.prepend(renderer.domElement);

      const szene = new T.Scene();
      const kamera = new T.PerspectiveCamera(32, 1, 10, 9000);
      const ring = new T.Group();
      szene.add(ring);
      const lader = new T.TextureLoader();
      const texturen = await Promise.all(ringBilder.map((r) => lader.loadAsync(r.bild)));
      if (weg) return renderer.dispose();
      const tafeln = texturen.map((t) => {
        t.colorSpace = T.NoColorSpace;
        t.anisotropy = 8;
        t.generateMipmaps = true;
        const bild = t.image as HTMLImageElement;
        const material = new T.ShaderMaterial({
          vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, side: T.DoubleSide,
          uniforms: { uBild: { value: t }, uBildVerh: { value: bild.width / bild.height }, uVerh: { value: 1.6 }, uRadius: { value: 1 }, uHell: { value: 1 }, uDa: { value: 0 } },
        });
        const tafel = new T.Mesh(new T.BufferGeometry(), material);
        ring.add(tafel);
        return tafel;
      });
      const schrift = new T.Mesh(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({ transparent: true, depthWrite: false }));
      szene.add(schrift);

      let radius = 1;
      function miss() {
        const b = box.getBoundingClientRect();
        const r = h1.getBoundingClientRect();
        const schmal = b.width < 760;
        renderer.setSize(b.width, b.height);
        kamera.aspect = b.width / b.height;
        kamera.position.z = b.height / 2 / Math.tan((kamera.fov * Math.PI) / 360);
        kamera.updateProjectionMatrix();

        const mitte = { x: r.left - b.left + r.width / 2 - b.width / 2, y: b.height / 2 - (r.top - b.top + r.height / 2) };
        radius = schmal ? b.width * 0.62 : Math.min(b.width * 0.41, b.height * 0.64);
        const breite = radius * (schmal ? 0.66 : 0.46);
        const hoehe = breite / 1.6;
        ring.position.set(schmal ? 0 : mitte.x * 0.4, mitte.y - (schmal ? 0.1 : 0.045) * b.height, 0);
        ring.rotation.set(schmal ? 0.46 : 0.34, 0, schmal ? -0.16 : -0.13);
        for (const tafel of tafeln) {
          const g = new T.PlaneGeometry(breite, hoehe, 28, 1);
          const p = g.attributes.position!;
          for (let i = 0; i < p.count; i++) {
            const w = p.getX(i) / radius;
            p.setX(i, Math.sin(w) * radius);
            p.setZ(i, Math.cos(w) * radius);
          }
          g.computeBoundingSphere();
          tafel.geometry.dispose();
          tafel.geometry = g;
          tafel.material.uniforms.uRadius!.value = radius;
        }

        // Überschrift als Textur, Zeile für Zeile wie im Dokument
        const stil = getComputedStyle(h1);
        const rand = 24;
        const c = document.createElement("canvas");
        c.width = (r.width + rand * 2) * dichte;
        c.height = (r.height + rand * 2) * dichte;
        const x = c.getContext("2d")!;
        x.scale(dichte, dichte);
        x.font = `${stil.fontWeight} ${stil.fontSize} ${stil.fontFamily}`;
        x.letterSpacing = stil.letterSpacing;
        x.textAlign = "center";
        x.textBaseline = "alphabetic";
        x.fillStyle = "#f5f5f3";
        const zeilen = [...h1.children];
        for (const z of zeilen) {
          const zr = z.getBoundingClientRect();
          const m = x.measureText(z.textContent!);
          const hoch = m.fontBoundingBoxAscent + m.fontBoundingBoxDescent;
          x.fillText(z.textContent!, zr.left - r.left + zr.width / 2 + rand, zr.top - r.top + rand + (zr.height - hoch) / 2 + m.fontBoundingBoxAscent);
        }
        schrift.material.map?.dispose();
        const t = new T.CanvasTexture(c);
        t.colorSpace = T.NoColorSpace;
        schrift.material.map = t;
        schrift.material.needsUpdate = true;
        schrift.scale.set(r.width + rand * 2, r.height + rand * 2, 1);
        schrift.position.set(mitte.x, mitte.y, 0);
      }
      miss();

      let winkel = -0.5;
      let tempo = 0;
      let greift = false;
      let letztesX = 0;
      let weit = 0;
      let start = 0;
      let bild = 0;
      let vorher = 0;
      let letzterScroll = scrollY;
      const zeiger = new T.Vector2(9, 9);
      const neigung = { x: 0, y: 0 };
      const strahl = new T.Raycaster();
      let getroffen = -1;

      function male(jetzt: number) {
        bild = 0;
        start ||= jetzt;
        const dt = Math.min(0.05, (jetzt - (vorher || jetzt)) / 1000);
        vorher = jetzt;
        const auf = ruhig ? 1 : Math.min(1, (jetzt - start) / 1700);
        const da = 1 - Math.pow(1 - auf, 4);

        if (!greift) {
          tempo *= Math.pow(0.06, dt);
          if (!ruhig) winkel -= dt * (getroffen >= 0 ? 0.03 : 0.16);
          winkel += tempo * dt;
        }
        if (!ruhig) winkel -= (scrollY - letzterScroll) * 0.0011;
        letzterScroll = scrollY;

        const zielX = Math.abs(zeiger.x) > 1 || ruhig ? 0 : zeiger.x;
        const zielY = Math.abs(zeiger.y) > 1 || ruhig ? 0 : zeiger.y;
        neigung.x += (zielX - neigung.x) * Math.min(1, dt * 4);
        neigung.y += (zielY - neigung.y) * Math.min(1, dt * 4);
        kamera.position.x = neigung.x * 70;
        kamera.position.y = neigung.y * 45;
        kamera.lookAt(0, 0, 0);

        tafeln.forEach((tafel, i) => {
          tafel.rotation.y = winkel + (i / tafeln.length) * Math.PI * 2 * da + (1 - da) * 2.4;
          tafel.scale.setScalar(0.35 + 0.65 * da);
          // Von hinten nach vorne zeichnen, der Name liegt bei 0
          tafel.renderOrder = Math.cos(tafel.rotation.y) * 100;
          const u = tafel.material.uniforms;
          u.uDa!.value = Math.min(1, da * 1.6);
          const hell = getroffen >= 0 && getroffen !== i ? 0.45 : 1;
          u.uHell!.value += (hell - u.uHell!.value) * Math.min(1, dt * 9);
        });

        if (!greift && Math.abs(zeiger.x) <= 1) {
          strahl.setFromCamera(zeiger, kamera);
          const t = strahl.intersectObjects(tafeln).find((h) => h.point.z > 0);
          const neu = t ? tafeln.indexOf(t.object as (typeof tafeln)[number]) : -1;
          if (neu !== getroffen) {
            getroffen = neu;
            setName(neu >= 0 ? ringBilder[neu]!.name : "");
            box.style.cursor = neu >= 0 ? "pointer" : "";
          }
        }
        renderer.render(szene, kamera);
        weiter();
      }
      let sichtbar = true;
      function weiter() {
        if (!bild && sichtbar && !weg) bild = requestAnimationFrame(male);
      }

      const setze = (e: PointerEvent) => {
        const b = box.getBoundingClientRect();
        zeiger.set(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2);
        schild.current!.style.transform = `translate(${e.clientX - b.left + 18}px, ${e.clientY - b.top + 18}px)`;
      };
      const runter = (e: PointerEvent) => {
        setze(e);
        greift = true;
        weit = 0;
        tempo = 0;
        letztesX = e.clientX;
        box.setPointerCapture(e.pointerId);
      };
      const bewege = (e: PointerEvent) => {
        setze(e);
        if (!greift) return;
        const dx = e.clientX - letztesX;
        letztesX = e.clientX;
        weit += Math.abs(dx);
        winkel += dx / radius;
        tempo = tempo * 0.7 + (dx / radius) * 60 * 0.3;
      };
      const hoch = (e: PointerEvent) => {
        if (!greift) return;
        greift = false;
        if (weit > 6 || e.type === "pointercancel") return;
        strahl.setFromCamera(zeiger, kamera);
        const t = strahl.intersectObjects(tafeln).find((h) => h.point.z > 0);
        if (t) document.getElementById(ringBilder[tafeln.indexOf(t.object as (typeof tafeln)[number])]!.ziel)?.scrollIntoView({ behavior: ruhig ? "auto" : "smooth" });
      };
      const raus = () => {
        zeiger.set(9, 9);
        getroffen = -1;
        setName("");
      };
      box.addEventListener("pointerdown", runter);
      box.addEventListener("pointermove", bewege);
      box.addEventListener("pointerup", hoch);
      box.addEventListener("pointercancel", hoch);
      box.addEventListener("pointerleave", raus);
      const groesse = new ResizeObserver(miss);
      groesse.observe(box);
      const seher = new IntersectionObserver(([e]) => {
        sichtbar = e!.isIntersecting;
        vorher = 0;
        letzterScroll = scrollY;
        weiter();
      });
      seher.observe(box);
      bereit.current();

      aufraeumen = () => {
        cancelAnimationFrame(bild);
        groesse.disconnect();
        seher.disconnect();
        box.removeEventListener("pointerdown", runter);
        box.removeEventListener("pointermove", bewege);
        box.removeEventListener("pointerup", hoch);
        box.removeEventListener("pointercancel", hoch);
        box.removeEventListener("pointerleave", raus);
        texturen.forEach((t) => t.dispose());
        tafeln.forEach((t) => (t.geometry.dispose(), t.material.dispose()));
        schrift.material.map?.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }

    const box = halter.current;
    const h1 = box?.parentElement?.querySelector("h1");
    if (box && h1) void starte(box, h1).catch(() => {});
    return () => {
      weg = true;
      aufraeumen();
    };
  }, []);

  return (
    <div ref={halter} className="ring" aria-hidden="true">
      <div ref={schild} className="schild" data-an={name ? "" : undefined}>{name} {ansehen}</div>
    </div>
  );
}
