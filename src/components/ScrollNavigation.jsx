
import { useState, useEffect } from "react";
import "./ScrollNavigation.css";

export default function ScrollNavigation() {
  const [scrollUp, setScrollUp] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      const scrollableHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setScrollUp(scrollPosition > scrollableHeight / 2);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleClick = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: scrollUp
        ? 0
        : document.documentElement.scrollHeight,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <button
      className="floating-scroll-btn"
      onClick={handleClick}
      aria-label={scrollUp ? "Scroll to top" : "Scroll to bottom"}
      title={scrollUp ? "Back to top" : "Go to bottom"}
    >
      {scrollUp ? "↑" : "↓"}
    </button>
  );
}
