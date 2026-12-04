import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    // If the URL contains a hash such as #experience,
    // scroll to that specific section.
    if (location.hash) {
      const sectionId = decodeURIComponent(
        location.hash.replace("#", "")
      );

      const timeout = window.setTimeout(() => {
        const element = document.getElementById(sectionId);

        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }, 100);

      return () => {
        window.clearTimeout(timeout);
      };
    }

    // If there is no hash, such as /projects,
    // automatically move to the top of the page.
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "auto",
    });
  }, [location.pathname, location.hash]);

  return null;
}