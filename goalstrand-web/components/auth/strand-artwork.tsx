"use client";

import { useEffect, useRef } from "react";
import styles from "./strand-artwork.module.css";

type NodePoint = {
  x: number;
  y: number;
  completed: boolean;
  isGoal: boolean;
  goalId?: number;
};

type Particle = {
  x: number;
  y: number;
  size: number;
  alpha: number;
  speed: number;
};

type CompletionAnimation = {
  x: number;
  y: number;
  scale: number;
  alpha: number;
  title: string;
};

function getCubicBezierPoint(
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  t: number
) {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;

  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y
  };
}

function getControlPoints(n1: NodePoint, n2: NodePoint) {
  const dx = (n2.x - n1.x) * 0.45;

  return {
    cp1: { x: n1.x + dx, y: n1.y },
    cp2: { x: n2.x - dx, y: n2.y }
  };
}

export function StrandArtwork() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const milestoneRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const milestoneText = milestoneRef.current;

    if (!canvas || !milestoneText || !canvas.parentElement) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return;
    }

    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let pulseProgress = 0;
    let goalCounter = 1;
    let cameraX = -120;
    let targetCameraX = -120;
    let isMoving = false;
    let completionAnim: CompletionAnimation | null = null;
    let animationFrameId = 0;
    let intervalId = 0;

    const particles: Particle[] = Array.from({ length: 16 }, () => ({
      x: Math.random() * 400 - 100,
      y: Math.random() * 300 - 50,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.35 + 0.1,
      speed: Math.random() * 0.15 + 0.05
    }));

    const nodes: NodePoint[] = [
      { x: -120, y: 15, completed: true, isGoal: false },
      { x: -40, y: -25, completed: true, isGoal: true, goalId: goalCounter++ },
      { x: 40, y: 25, completed: false, isGoal: false },
      { x: 120, y: -15, completed: false, isGoal: false },
      { x: 210, y: 30, completed: false, isGoal: true, goalId: goalCounter++ }
    ];

    const resizeCanvas = () => {
      if (!canvas.parentElement) {
        return;
      }

      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      width = rect.width;
      height = rect.height;

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      if (
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom
      ) {
        targetMouseX = (event.clientX - rect.left - width / 2) * 0.0003;
        targetMouseY = (event.clientY - rect.top - height / 2) * 0.0003;
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      const refinedTargetX = mouseX * 120;
      const refinedTargetY = mouseY * 80;

      const originX = width * 0.35 - cameraX + refinedTargetX;
      let originY = height / 2 + refinedTargetY;

      originY = Math.max(50, Math.min(height - 50, originY));

      const toScreen = (point: { x: number; y: number }) => ({
        x: point.x + originX,
        y: point.y + originY
      });

      particles.forEach((particle) => {
        particle.x += particle.speed;

        if (particle.x > cameraX + width) {
          particle.x = cameraX - 100;
        }

        const px = particle.x - cameraX + width * 0.35 + mouseX * 60;
        const py = particle.y + height / 2 + mouseY * 60;

        ctx.fillStyle = `rgba(59, 130, 246, ${particle.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const activeIdx = nodes.findIndex((node) => !node.completed);
      const prevIdx = activeIdx > 0 ? activeIdx - 1 : nodes.length - 1;

      let activePos = { x: nodes[prevIdx].x, y: nodes[prevIdx].y };

      if (isMoving && activeIdx > 0) {
        pulseProgress += 0.018;

        if (pulseProgress > 1) {
          pulseProgress = 1;
        }

        const n1 = nodes[prevIdx];
        const n2 = nodes[activeIdx];
        const { cp1, cp2 } = getControlPoints(n1, n2);

        activePos = getCubicBezierPoint(n1, cp1, cp2, n2, pulseProgress);

        if (pulseProgress >= 1) {
          isMoving = false;
          n2.completed = true;

          if (n2.isGoal) {
            completionAnim = {
              x: n2.x,
              y: n2.y,
              scale: 0,
              alpha: 1,
              title: `MILESTONE #${n2.goalId}`
            };

            milestoneText.textContent = `✦ MILESTONE #${n2.goalId} REACHED`;

            const last = nodes[nodes.length - 1];

            nodes.push(
              {
                x: last.x + 80,
                y: last.y + (Math.random() > 0.5 ? 25 : -25),
                completed: false,
                isGoal: false
              },
              {
                x: last.x + 160,
                y: last.y + (Math.random() > 0.5 ? 25 : -25),
                completed: false,
                isGoal: false
              },
              {
                x: last.x + 250,
                y: last.y + (Math.random() > 0.5 ? 20 : -20),
                completed: false,
                isGoal: true,
                goalId: goalCounter++
              }
            );
          } else {
            milestoneText.textContent = "STEP IN PROGRESS...";
          }
        }
      }

      targetCameraX = activePos.x;
      cameraX += (targetCameraX - cameraX) * 0.035;

      ctx.beginPath();
      const startPt = toScreen(nodes[0]);
      ctx.moveTo(startPt.x, startPt.y);

      for (let index = 0; index < nodes.length - 1; index += 1) {
        const n1 = nodes[index];
        const n2 = nodes[index + 1];
        const { cp1, cp2 } = getControlPoints(n1, n2);

        const sCp1 = toScreen(cp1);
        const sCp2 = toScreen(cp2);
        const sN2 = toScreen(n2);

        ctx.bezierCurveTo(sCp1.x, sCp1.y, sCp2.x, sCp2.y, sN2.x, sN2.y);
      }

      ctx.strokeStyle = "rgba(209, 213, 219, 0.6)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 4]);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.beginPath();
      ctx.moveTo(startPt.x, startPt.y);

      for (let index = 0; index < nodes.length - 1; index += 1) {
        if (!nodes[index + 1].completed) {
          continue;
        }

        const n1 = nodes[index];
        const n2 = nodes[index + 1];
        const { cp1, cp2 } = getControlPoints(n1, n2);
        const sCp1 = toScreen(cp1);
        const sCp2 = toScreen(cp2);
        const sN2 = toScreen(n2);

        ctx.bezierCurveTo(sCp1.x, sCp1.y, sCp2.x, sCp2.y, sN2.x, sN2.y);
      }

      ctx.strokeStyle = "rgba(59, 130, 246, 0.25)";
      ctx.lineWidth = 4.5;
      ctx.stroke();
      ctx.strokeStyle = "#3b82f6";
      ctx.lineWidth = 2;
      ctx.stroke();

      if (isMoving && activeIdx > 0) {
        const n1 = nodes[prevIdx];
        const n2 = nodes[activeIdx];
        const { cp1, cp2 } = getControlPoints(n1, n2);

        ctx.beginPath();
        const sN1 = toScreen(n1);
        ctx.moveTo(sN1.x, sN1.y);

        for (let t = 0; t <= pulseProgress; t += 0.05) {
          const point = getCubicBezierPoint(n1, cp1, cp2, n2, t);
          const screenPoint = toScreen(point);
          ctx.lineTo(screenPoint.x, screenPoint.y);
        }

        ctx.strokeStyle = "#3b82f6";
        ctx.lineWidth = 2.2;
        ctx.stroke();

        const sActive = toScreen(activePos);
        const grad = ctx.createRadialGradient(sActive.x, sActive.y, 1, sActive.x, sActive.y, 8);
        grad.addColorStop(0, "rgba(59, 130, 246, 0.8)");
        grad.addColorStop(1, "rgba(59, 130, 246, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sActive.x, sActive.y, 8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(sActive.x, sActive.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (completionAnim) {
        completionAnim.scale += 0.035;
        completionAnim.alpha -= 0.018;

        if (completionAnim.alpha > 0) {
          const sp = toScreen(completionAnim);

          ctx.strokeStyle = `rgba(59, 130, 246, ${completionAnim.alpha * 0.4})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 8 + completionAnim.scale * 22, 0, Math.PI * 2);
          ctx.stroke();

          const cardY = sp.y - 28 - completionAnim.scale * 5;

          ctx.fillStyle = `rgba(255, 255, 255, ${completionAnim.alpha * 0.95})`;
          ctx.strokeStyle = `rgba(59, 130, 246, ${completionAnim.alpha * 0.6})`;
          ctx.shadowColor = "rgba(59, 130, 246, 0.12)";
          ctx.shadowBlur = 10;

          ctx.beginPath();
          ctx.roundRect(sp.x - 60, cardY - 11, 120, 22, 11);
          ctx.fill();
          ctx.stroke();
          ctx.shadowBlur = 0;

          ctx.fillStyle = `rgba(30, 41, 59, ${completionAnim.alpha})`;
          ctx.font = "500 10px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(`✦ ${completionAnim.title}`, sp.x, cardY + 3);
        } else {
          completionAnim = null;
        }
      }

      for (let index = 0; index < nodes.length; index += 1) {
        const node = nodes[index];
        const sp = toScreen(node);

        if (sp.x < -40 || sp.x > width + 40) {
          continue;
        }

        if (node.isGoal) {
          if (node.completed) {
            ctx.fillStyle = "#3b82f6";
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 4.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = "rgba(59, 130, 246, 0.3)";
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 8.5, 0, Math.PI * 2);
            ctx.stroke();
          } else {
            ctx.fillStyle = "#ffffff";
            ctx.strokeStyle = "#3b82f6";
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
          }

          continue;
        }

        if (node.completed) {
          ctx.fillStyle = "#3b82f6";
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = "#ffffff";
          ctx.strokeStyle = "#d1d5db";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 2, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    resizeObserver.observe(canvas.parentElement);
    resizeCanvas();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("mousemove", handleMouseMove);

    intervalId = window.setInterval(() => {
      if (!isMoving) {
        isMoving = true;
        pulseProgress = 0;
      }
    }, 2000);

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      window.clearInterval(intervalId);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className={styles.stack}>
      <div className={styles.canvasArtworkWrapper}>
        <canvas id="artCanvas" ref={canvasRef} className={styles.artCanvas} />
      </div>

      <div className={styles.artMeta}>
        <span className={styles.artTitle}>Strand Flow</span>
        <span id="milestone-text" ref={milestoneRef} className={styles.artStatus}>
          EVOLVING...
        </span>
      </div>
    </div>
  );
}
