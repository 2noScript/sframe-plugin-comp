import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};
const liftCurve = (start, peak, end, t) => {
  if (t <= start || t >= end) return 0;
  if (t < peak) return smooth(start, peak, t);
  return 1 - smooth(peak, end, t);
};
const seeded = (i) => {
  const v = Math.sin(i * 197.31 + 43.17) * 43758.5453;
  return v - Math.floor(v);
};

function createScene(root, { ticksPerSecond }) {
  const bg = mountCanvas(root.querySelector(".bg-canvas"));
  const cameraRig = root.querySelector(".camera-rig");
  const lampHalo = root.querySelector(".lamp-halo");

  const eagle = root.querySelector(".tattoo-eagle");
  const swallow = root.querySelector(".tattoo-swallow");
  const rose = root.querySelector(".tattoo-rose");
  const cat = root.querySelector(".tattoo-cat");
  const catTeeth = root.querySelectorAll(".cat-fangs-teeth");
  const claws = [1, 2, 3].map((n) => root.querySelector(`.claw-${n}`));

  const banner = root.querySelector(".heart-banner");
  const bannerText = root.querySelector(".banner-text");
  const scrapsGroup = root.querySelector(".paper-scraps");

  const sign = root.querySelector(".name-sign");
  const signTitle = root.querySelector("[data-sign-title]");
  const signOffer = root.querySelector(".sign-offer");
  const signSub = root.querySelector(".sign-sub");
  const gloss = root.querySelector(".gloss-streak");

  // Build deterministic paper scraps once
  const scrapSpecs = Array.from({ length: 12 }, (_, i) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    el.setAttribute("points", "-5,-3 5,-1 2,5 -4,3");
    el.setAttribute("fill", i % 3 === 0 ? "#c8242a" : "#fdfaf0");
    el.setAttribute("stroke", "#141414");
    el.setAttribute("stroke-width", "1.2");
    el.setAttribute("opacity", "0");
    scrapsGroup.appendChild(el);
    const angle = (i / 12) * Math.PI * 2 + seeded(i) * 0.4;
    const speed = 120 + seeded(i + 20) * 110;
    return { el, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 60, rot: (seeded(i + 40) - 0.5) * 420 };
  });

  const applySticker = (group, baseX, baseY, lift, extraScaleX = 1) => {
    const border = group.querySelector(".white-border");
    const shadow = group.querySelector(".shadow");
    const body = group.querySelector(".sticker-body");
    const s = 1 + 0.34 * lift;
    const ty = -18 * lift;
    group.setAttribute("transform", `translate(${baseX} ${baseY})`);
    body.setAttribute("transform", `translate(0 ${ty}) scale(${s * extraScaleX} ${s})`);
    border.setAttribute("opacity", lift > 0.02 ? "1" : "0");
    shadow.setAttribute("opacity", String(lift > 0.02 ? 0.28 + 0.25 * lift : 0));
    shadow.setAttribute("transform", `scale(${1 + 0.55 * lift})`);
  };

  bg.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Subtle continuous camera push-in & lamp flicker
      const camScale = 1 + 0.06 * smooth(0, 6, t);
      cameraRig.setAttribute("transform", `translate(480 270) scale(${camScale}) translate(-480 -270)`);
      const flicker = 0.94 + 0.06 * Math.sin(t * 21.3) * Math.cos(t * 9.7);
      lampHalo.setAttribute("opacity", String(flicker));

      // 1. Eagle pops out (0.45s - 1.55s)
      const eagleLift = liftCurve(0.45, 0.95, 1.55, t);
      applySticker(eagle, 480, 302, eagleLift);

      // Paper scraps burst during eagle pop
      const scrapP = clamp01((t - 0.55) / 0.85);
      for (const sp of scrapSpecs) {
        if (t < 0.55 || t > 1.45) {
          sp.el.setAttribute("opacity", "0");
        } else {
          const sx = sp.vx * scrapP;
          const sy = sp.vy * scrapP + 180 * scrapP * scrapP;
          sp.el.setAttribute("transform", `translate(${sx} ${sy}) rotate(${sp.rot * scrapP})`);
          sp.el.setAttribute("opacity", String(1 - scrapP));
        }
      }

      // 2. Swallow pops & flips (1.55s - 2.35s)
      const swallowLift = liftCurve(1.55, 1.95, 2.35, t);
      const flipP = clamp01((t - 1.65) / 0.6);
      const flipScaleX = t >= 1.65 && t <= 2.25 ? Math.cos(Math.PI * 2 * flipP) : 1;
      applySticker(swallow, 248, 168, swallowLift, flipScaleX);

      // 3. Rose blooms (2.35s - 3.15s)
      const roseLift = liftCurve(2.35, 2.75, 3.15, t);
      applySticker(rose, 705, 170, roseLift);

      // 4. Black Cat bares fangs + 3 claw marks (3.15s - 3.95s)
      const catLift = liftCurve(3.15, 3.55, 3.95, t);
      applySticker(cat, 254, 396, catLift);
      const fangOn = t >= 3.25 && t <= 3.95 ? 1 : 0;
      for (const tooth of catTeeth) tooth.setAttribute("opacity", String(fangOn));
      claws.forEach((claw, idx) => {
        const cp = smooth(3.35 + idx * 0.14, 3.55 + idx * 0.14, t);
        claw.setAttribute("stroke-dashoffset", String(72 * (1 - cp)));
      });

      // 5. Heart banner unfurls & types (3.55s - 4.35s)
      const bannerSx = 0.15 + 0.85 * smooth(3.55, 3.95, t);
      banner.setAttribute("transform", `scale(${bannerSx} 1)`);
      const bannerFull = "FRI WALK-INS";
      const bChars = Math.floor(bannerFull.length * clamp01((t - 3.92) / 0.45));
      bannerText.textContent = bannerFull.slice(0, bChars);

      // 6. Name Sign slides up + types + offer + gloss streak (4.25s - 6.0s)
      const signP = smooth(4.25, 4.65, t);
      sign.style.transform = `translate(-50%, ${190 * (1 - signP)}px)`;
      const shopFull = "IRON INK";
      const sChars = Math.floor(shopFull.length * clamp01((t - 4.55) / 0.45));
      signTitle.textContent = shopFull.slice(0, sChars);
      const offerP = smooth(4.95, 5.18, t);
      signOffer.style.transform = `scale(${offerP})`;
      signSub.style.opacity = String(smooth(5.1, 5.3, t));
      const glossP = clamp01((t - 5.25) / 0.55);
      gloss.style.transform = `translateX(${-120 + glossP * 820}px) skewX(-22deg)`;
    },
    dispose() {
      bg.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
