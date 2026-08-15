"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import basketballImage from "../../basketball.png";

export function CursorBasketball() {
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ball = ballRef.current;
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!ball || !finePointer.matches || reducedMotion.matches) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rotation = 0;
    let animationFrame = 0;

    const animate = () => {
      const deltaX = targetX - currentX;
      const deltaY = targetY - currentY;

      currentX += deltaX * 0.2;
      currentY += deltaY * 0.2;
      rotation += Math.hypot(deltaX, deltaY) * 0.12;

      ball.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) rotate(${rotation}deg)`;
      animationFrame = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      targetX = event.clientX + 16;
      targetY = event.clientY + 16;
      ball.dataset.visible = "true";
    };

    const handlePointerLeave = () => {
      ball.dataset.visible = "false";
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    animationFrame = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
    };
  }, []);

  return (
    <div ref={ballRef} className="cursor-basketball" aria-hidden="true">
      <Image
        src={basketballImage}
        alt=""
        width={40}
        height={40}
        sizes="40px"
        priority
        className="cursor-basketball__image"
      />
    </div>
  );
}
