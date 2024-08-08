import { useEffect, useRef } from "react";

export const useMouseParallax = (ballRefs) => {
  const mouse = useRef({ x: 0, y: 0 });
  
  // factor: قوة الإزاحة (سالب يعني عكس اتجاه الماوس، موجب يعني مع الاتجاه)
  const ballsData = useRef([
    { x: 0, y: 0, factor: -0.05 }, // تتحرك عكس الماوس بنسبة 5%
    { x: 0, y: 0, factor: 0.03 },  // تتحرك مع الماوس بنسبة 3%
    { x: 0, y: 0, factor: -0.08 }, // تتحرك عكس الماوس بنسبة 8%
  ]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // نحسب موقع الماوس بالنسبة لمنتصف الشاشة
      mouse.current = { 
        x: e.clientX - window.innerWidth / 2, 
        y: e.clientY - window.innerHeight / 2 
      };
    };

    window.addEventListener("mousemove", handleMouseMove);

    let animationFrameId;

    const animate = () => {
      ballRefs.forEach((ref, index) => {
        if (!ref.current) return;

        const data = ballsData.current[index];

        // الهدف هو: (موقع الماوس من المنتصف) * (معامل التحرك)
        const targetX = mouse.current.x * data.factor;
        const targetY = mouse.current.y * data.factor;

        // نعومة الحركة (Lerp) لكي لا تكون الحركة حادة جداً
        data.x += (targetX - data.x) * 0.1;
        data.y += (targetY - data.y) * 0.1;

        ref.current.style.transform = `translate3d(${data.x}px, ${data.y}px, 0)`;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);
};