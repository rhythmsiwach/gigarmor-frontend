import { useState } from "react";

export default function useClaims() {
  const [openClaims, setOpenClaims] = useState({ cl1: true, cl2: false, cl3: false });
  const [ztState, setZtState] = useState({ running: false, steps: [0,0,0,0,0], showPayout: false });

  const toggleClaim = (id) => setOpenClaims((prev) => ({ ...prev, [id]: !prev[id] }));

  const runDemo = () => {
    if (ztState.running) return;
    setZtState({ running: true, steps: [0,0,0,0,0], showPayout: false });
    [0,1200,2400,3600,5000].forEach((delay, i) => {
      setTimeout(() => {
        setZtState((state) => {
          const steps = [...state.steps];
          steps[i] = 1;
          if (i > 0) steps[i - 1] = 2;
          return { ...state, steps };
        });
        if (i === 4) {
          setTimeout(() => {
            setZtState({ running: false, steps: [2,2,2,2,2], showPayout: true });
          }, 800);
        }
      }, delay);
    });
  };

  return { openClaims, toggleClaim, ztState, runDemo };
}
