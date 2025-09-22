import React, { useEffect, useRef } from 'react';

interface BlurTextProps {
  /**
   * The string to animate. Each word is animated separately for a nice staggered reveal.
   */
  text: string;
  /**
   * Optional CSS class to append to the wrapper span. This allows you to control
   * things like font size or colour from the outside.
   */
  className?: string;
  /**
   * Intersection threshold between 0 and 1 controlling how much of the text
   * needs to be in view before the animation begins.
   */
  threshold?: number;
}

/**
 * BlurText progressively reveals its text from a blurred state as it enters
 * the viewport. The animation is triggered once per mount using the
 * `IntersectionObserver` API so that the words animate when scrolled into
 * view and remain visible thereafter. Each word is offset slightly via a CSS
 * custom property (`--i`) to create a cascading effect.
 */
const BlurText: React.FC<BlurTextProps> = ({ text, className = '', threshold = 0.1 }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            element.classList.add('blur-text-visible');
            observer.disconnect();
          }
        });
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <span ref={ref} className={`blur-text ${className}`.trim()}>
      {text.split(' ').map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="blur-text-word"
          style={{
            // The index is exposed as a CSS custom property. This allows the
            // animation delay for each word to be defined in CSS rather than
            // inline styles, making the effect easy to customise globally.
            ['--i' as any]: i,
          }}
        >
          {word + (i < text.split(' ').length - 1 ? ' ' : '')}
        </span>
      ))}
    </span>
  );
};

export default BlurText;