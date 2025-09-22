import React, { useEffect, useState } from 'react';

export interface GradualBlurProps {
  /**
   * Height of the blur overlay in pixels. The blur effect will fade in over
   * this distance as the user scrolls past the top of the page. Default
   * is 100 px.
   */
  height?: number;
  /**
   * Position to anchor the overlay. Use `'top'` for a blur at the top of the
   * viewport or `'bottom'` for one at the bottom. Defaults to `'top'`.
   */
  position?: 'top' | 'bottom';
  /**
   * Maximum amount of blur in pixels when the scroll amount equals the height.
   * Defaults to 10 px.
   */
  maxBlur?: number;
}

/**
 * GradualBlur overlays a blurred gradient at the edge of the viewport. As the
 * user scrolls into the page, the overlay becomes more blurred, creating a
 * smooth transition from the header section to the body content. The effect
 * resets when the user scrolls back to the top.
 */
const GradualBlur: React.FC<GradualBlurProps> = ({ height = 100, position = 'top', maxBlur = 10 }) => {
  const [blurAmount, setBlurAmount] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      // Compute a ratio between 0 and 1 based on how much the user has scrolled
      // relative to the overlay height. Clamp values to avoid over-blurring.
      const ratio = Math.min(scrollY / height, 1);
      setBlurAmount(ratio * maxBlur);
    };
    // Listen for scroll events on mount.
    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [height, maxBlur]);

  const style: React.CSSProperties = {
    position: 'fixed',
    left: 0,
    right: 0,
    [position]: 0,
    height: `${height}px`,
    pointerEvents: 'none',
    // Use a gradient mask to fade the blur; otherwise the effect is visible
    // abruptly. The mask fades from fully opaque to transparent over the
    // overlay height so that the content underneath gradually becomes sharp.
    maskImage: `linear-gradient(${position === 'top' ? 'to bottom' : 'to top'}, black 0%, transparent 100%)`,
    WebkitMaskImage: `linear-gradient(${position === 'top' ? 'to bottom' : 'to top'}, black 0%, transparent 100%)`,
    backdropFilter: `blur(${blurAmount}px)`,
    WebkitBackdropFilter: `blur(${blurAmount}px)`
  };

  return <div className="gradual-blur-overlay" style={style} />;
};

export default GradualBlur;