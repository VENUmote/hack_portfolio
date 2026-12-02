import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const butterflyArtwork = `
  <svg viewBox="0 0 32 32" role="presentation">
    <path class="wing-left" d="M15.2 14.5C11.3 7 3.2 5.3 2 9.2c-1.3 4.1 3.4 9.2 12.9 8.3-7.8 1.1-9.6 6.7-6.1 8.1 3.1 1.2 6.1-3.4 7-8.3z"/>
    <path class="wing-right" d="M16.8 14.5C20.7 7 28.8 5.3 30 9.2c1.3 4.1-3.4 9.2-12.9 8.3 7.8 1.1 9.6 6.7 6.1 8.1-3.1 1.2-6.1-3.4-7-8.3z"/>
    <path class="body" d="M15.2 12.8c0-2.2 1.6-2.2 1.6 0v7.9c0 1.5-1.6 1.5-1.6 0z"/>
  </svg>`;

export default function MagicAtmosphere() {
  const canvasRef = useRef(null);
  const layerRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    const layer = layerRef.current;
    const glow = glowRef.current;
    if (!canvas || !context || !layer || !glow) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stars = [];
    let frame = 0;

    const drawStars = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(80, Math.floor((width * height) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.1 + 0.25,
        opacity: Math.random() * 0.46 + 0.12,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.003
      }));
    };

    const renderStars = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      stars.forEach((star) => {
        star.phase += star.speed;
        const opacity = star.opacity * (0.65 + Math.sin(star.phase) * 0.35);
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 117, 105, ${opacity})`;
        context.fill();
      });
      if (!reducedMotion.matches) frame = requestAnimationFrame(renderStars);
    };

    const startStarfield = () => {
      cancelAnimationFrame(frame);
      drawStars();
      renderStars();
    };

    const addClickEffect = (event) => {
      const { clientX: x, clientY: y } = event;
      const special = event.target instanceof Element
        && Boolean(event.target.closest(".magic-trigger, [data-special-butterfly]"));

      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      layer.append(ripple);

      const glowParticle = document.createElement("span");
      glowParticle.className = "click-glow";
      glowParticle.style.left = `${x}px`;
      glowParticle.style.top = `${y}px`;
      layer.append(glowParticle);
      if (reducedMotion.matches) {
        window.setTimeout(() => {
          ripple.remove();
          glowParticle.remove();
        }, 120);
        return;
      }

      gsap.fromTo(ripple, { scale: 0.2, opacity: 0.8 }, {
        scale: 15,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => ripple.remove()
      });
      gsap.to(glowParticle, {
        scale: 7,
        opacity: 0,
        duration: 0.75,
        ease: "power2.out",
        onComplete: () => glowParticle.remove()
      });

      const count = special ? 7 : 3;
      for (let index = 0; index < count; index += 1) {
        const butterfly = document.createElement("span");
        const angle = Math.random() * Math.PI * 2;
        const distance = (special ? 95 : 65) + Math.random() * (special ? 105 : 75);
        butterfly.className = "butterfly";
        butterfly.innerHTML = butterflyArtwork;
        butterfly.style.left = `${x}px`;
        butterfly.style.top = `${y}px`;
        layer.append(butterfly);

        const flight = gsap.timeline({
          delay: index * 0.055,
          onComplete: () => butterfly.remove()
        });
        flight.fromTo(butterfly, { scale: 0.35, opacity: 0, rotation: -12 }, {
          scale: 0.9,
          opacity: 1,
          rotation: 0,
          duration: 0.2,
          ease: "power2.out"
        }).to(butterfly, {
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance - 55,
          scale: 0.2,
          opacity: 0,
          rotation: gsap.utils.random(-35, 35),
          duration: gsap.utils.random(1.15, 1.8),
          ease: "power2.out"
        });
      }
    };

    const moveGlow = (event) => {
      if (event.pointerType === "touch") return;
      glow.style.left = `${event.clientX}px`;
      glow.style.top = `${event.clientY}px`;
    };

    startStarfield();
    window.addEventListener("resize", startStarfield, { passive: true });
    window.addEventListener("pointermove", moveGlow, { passive: true });
    document.addEventListener("click", addClickEffect);
    reducedMotion.addEventListener?.("change", startStarfield);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", startStarfield);
      window.removeEventListener("pointermove", moveGlow);
      document.removeEventListener("click", addClickEffect);
      reducedMotion.removeEventListener?.("change", startStarfield);
      Array.from(layer.children).forEach((element) => gsap.killTweensOf(element));
      layer.replaceChildren();
    };
  }, []);

  return (
    <>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <canvas className="starfield" ref={canvasRef} aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <div className="interaction-layer" ref={layerRef} aria-hidden="true" />
    </>
  );
}
