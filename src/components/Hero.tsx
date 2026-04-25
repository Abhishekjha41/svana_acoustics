import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Target, ChevronRight } from 'lucide-react';
import styles from './Hero.module.css';

gsap.registerPlugin(ScrollTrigger);

const frameCount = 232;
const currentFrame = (index: number) =>
  `/ezgif-frame-${String(index).padStart(3, '0')}.jpg`;

export const Hero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const outerWrapperRef = useRef<HTMLElement>(null);
  const innerContainerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const images: HTMLImageElement[] = [];
    const obj = { frame: 1 };

    // Preload frames
    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = currentFrame(i);
      images.push(img);
    }

    const render = () => {
      const frameIndex = Math.min(frameCount - 1, Math.max(0, Math.floor(obj.frame) - 1));
      const img = images[frameIndex];

      if (img && img.complete) {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // 1. Define crop to remove bottom 15% veo watermark
        const sX = 0;
        const sY = 0;
        const sW = img.width;
        const sH = img.height * 0.85;

        // 2. Dynamic Fitting and Centering Calculation
        const canvasRatio = canvas.width / canvas.height;
        const imageRatio = sW / sH;
        let dX, dY, dW, dH;

        if (imageRatio > canvasRatio) {
          dW = canvas.width;
          dH = canvas.width / imageRatio;
          dX = 0;
          dY = (canvas.height - dH) / 2;
        } else {
          dW = canvas.height * imageRatio;
          dH = canvas.height;
          dX = (canvas.width - dW) / 2;
          dY = 0;
        }

        // 3. Draw the cropped, dynamically scaled, and centered image
        ctx.drawImage(img, sX, sY, sW, sH, dX, dY, dW, dH);
      }
    };

    images[0].onload = render;
    render(); // Draw whatever we have instantly

    // gsap.context handles StrictMode cleanup seamlessly and avoids 2x ScrollTriggers overlapping
    const gsapCtx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outerWrapperRef.current,
          start: "top top",
          end: "bottom bottom", // Entire 400vh space is tracked
          scrub: 0.5,
          pin: innerContainerRef.current, // Pin the inner 100vh canvas block
        }
      });

      // 1. Scrub frames. Takes full length of ScrollTrigger (duration: 1)
      tl.to(obj, {
        frame: frameCount,
        snap: "frame",
        ease: "none",
        onUpdate: render,
        duration: 1
      }, 0);

      // 2. Fade out Hero Text. Happens between 0 and 20% scroll progress.
      tl.to(textRef.current, {
        opacity: 0,
        y: -150,
        ease: "power2.inOut",
        duration: 0.2
      }, 0);

    }, outerWrapperRef);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      render();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gsapCtx.revert(); // Perfect unmount cleanup
    };
  }, []);

  return (
    <section ref={outerWrapperRef} className={styles.outerWrapper}>
      <div ref={innerContainerRef} className={styles.innerContainer}>
        <canvas ref={canvasRef} className={styles.canvasSequence} />

        <div ref={textRef} className={styles.contentOverlay}>
          <div className={styles.badge}>
            <Target size={16} />
            <span>SURVEY GRADE ACCURACY</span>
          </div>

          <h1 className={styles.title}>
            Navigate & Survey <br />
            <span className="text-gradient">Beneath the Surface</span>
          </h1>

          <p className={styles.subtitle}>
            Precision sonar systems engineered for hydrography, underwater robotics, and advanced autonomous navigation.
          </p>

          <div className={styles.actions}>
            <a href="#products" className="btn-primary">
              Explore Products
            </a>
            <a href="#contact" className="btn-secondary">
              Request Demo <ChevronRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
