import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useScrollReveal() {
  const location = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".scroll-reveal");

    // Browser support না থাকলে সব Section দৃশ্যমান রাখবে
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0,
          rootMargin: "0px 0px -30px 0px",
        }
      );

      elements.forEach((element) => {
        observer.observe(element);
      });

      // Route পরিবর্তনের পর Observer পরিষ্কার করবে
      return () => observer.disconnect();
    }
  }, [location.pathname, location.hash]);

  // Hash থাকলে সরাসরি নির্দিষ্ট Section-এ যাবে
  useEffect(() => {
    if (!location.hash) return;

    const targetId = location.hash.substring(1);

    const timeoutId = setTimeout(() => {
      const target = document.getElementById(targetId);

      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY,
          behavior: "instant",
        });
      }
    }, 100);

    return () => clearTimeout(timeoutId);
  }, [location.pathname, location.hash]);
}