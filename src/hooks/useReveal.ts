import { useCallback } from 'react';

/** Attach as a ref to any element you want to fade+slide in on scroll. */
export function useReveal<T extends HTMLElement>(): React.RefCallback<T> {
  return useCallback((node: T | null) => {
    if (!node) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -60px 0px' }
    );
    io.observe(node);
  }, []);
}
