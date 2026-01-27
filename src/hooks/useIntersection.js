import { useEffect, useState } from "react";

export default function useIntersection(ref, options = { threshold: 0.18 }) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  useEffect(() => {
    if (!ref?.current) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => setIsIntersecting(e.isIntersecting));
    }, options);
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, options.root, options.threshold, options]);
  return isIntersecting;
}
