"use client";

import { useEffect, useRef } from "react";

export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    class Star {
      x: number;
      y: number;
      z: number;
      radius: number;
      velocity: number;

      constructor(initial = false) {
        this.x = Math.random() * width;
        this.y = initial ? Math.random() * height : -10;
        this.z = Math.random() * 2; // Depth
        this.radius = Math.random() * 2 + 0.8;
        // Some stars move faster (falling stars)
        const isShooting = Math.random() > 0.90;
        this.velocity = isShooting 
          ? Math.random() * 6 + 4 
          : (Math.random() * 0.8 + 0.2) * (this.z + 1);
      }

      update() {
        this.y += this.velocity;
        // Move slightly right for a dynamic "falling" angle
        this.x += this.velocity * 0.3;

        if (this.y > height || this.x > width) {
          this.y = -10;
          this.x = Math.random() * width;
          const isShooting = Math.random() > 0.90;
          this.velocity = isShooting 
            ? Math.random() * 6 + 4 
            : (Math.random() * 0.8 + 0.2) * (this.z + 1);
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        // Dynamic opacity based on depth
        ctx.fillStyle = `rgba(255, 255, 255, ${this.z * 0.4 + 0.1})`;
        ctx.fill();

        // Draw tail for fast falling stars
        if (this.velocity > 1.5) {
          ctx.beginPath();
          ctx.moveTo(this.x, this.y);
          ctx.lineTo(this.x - this.velocity * 3 * 0.2, this.y - this.velocity * 3);
          ctx.strokeStyle = `rgba(255, 255, 255, ${this.z * 0.2})`;
          ctx.lineWidth = this.radius * 0.5;
          ctx.stroke();
        }
      }
    }

    const stars: Star[] = Array.from({ length: 400 }, () => new Star(true));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach((star) => {
        star.update();
        star.draw();
      });
      animationFrameId = requestAnimationFrame(render);
    };
    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 block h-full w-full pointer-events-none opacity-100 z-10"
    />
  );
}
