import { useEffect, useState } from "react";
import "../styles/LoadingScreen.css";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setExiting(true);
    }, 900);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 1300);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`loading-screen ${exiting ? "loading-exit" : ""}`}>
      <div className="loading-content">
        <div className="loading-logo">JK<span>.</span></div>

        <div className="loading-spinner"></div>

        <p>Preparing Experience...</p>
      </div>
    </div>
  );
}