"use client";

import { useEffect, useState } from "react";

const HEXAGON_PATH =
  "M1426.8091 675.80966C1441.7767 649.88516 1441.7766 617.94479 1426.8091 592.02029L1109.1952 41.896608C1094.2277 15.972046 1066.5664 .001831 1036.6314 .001831H401.4035C371.46839 .001831 343.80717 15.972046 328.83964 41.896608L11.22565 592.0203C-3.741889 617.9448-3.74188 649.8852 11.225658 675.8097L328.83964 1225.9334C343.80717 1251.8579 371.46836 1267.8281 401.40348 1267.8281H484.74214C515.1429 1267.8281 543.15878 1251.3617 557.9482 1224.8008L646.06478 1066.5496C678.0088 1009.1804 760.53128 1009.17996 792.47616 1066.5486L880.5969 1224.802C895.3866 1251.3622 923.4021 1267.8281 953.80239 1267.8281H1036.6312C1066.5663 1267.8281 1094.2277 1251.8579 1109.1952 1225.9334L1426.8091 675.80966Z";

const DROP_PATH =
  "M296.906 1114.6953C460.88285 1114.6953 593.81478 975.9511 593.8153 804.80197 593.8153 681.7717 440.38484 474.0705 354.1122 367.00215 338.64665 347.80867 329.97013 323.99586 329.97013 299.3468 329.97013 275.953 337.94075 253.3739 351.46253 234.28382 379.30305 194.97852 407.37394 147.39356 407.37394 115.29645 407.37373 51.61975 357.91419 .000854 296.906 .000854 235.8986 .001709 186.44158 51.62036 186.44139 115.29645 186.44139 146.78949 213.4645 193.19385 240.77919 232.05738 254.65808 251.80432 262.87638 275.10017 262.87638 299.23658 262.87638 324.7113 253.91826 349.31776 237.95578 369.1712 151.37694 476.85438 0 682.5973 0 804.80197 .000552 975.9508 132.9296 1114.6948 296.906 1114.6953Z";

export default function LogoPreloader() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);

  // Decide once whether to play the intro (safe under React StrictMode)
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = sessionStorage.getItem("micpl_intro_seen");
    if (alreadySeen || prefersReduced) return;

    sessionStorage.setItem("micpl_intro_seen", "1");
    setVisible(true);
  }, []);

  // Schedule auto-exit strictly whenever the preloader is visible (StrictMode-safe)
  useEffect(() => {
    if (!visible) return;

    const exitTimer = setTimeout(() => setExiting(true), 2100);
    const hideTimer = setTimeout(() => setVisible(false), 2850);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => setVisible(false), 450);
  };

  if (!visible) return null;

  return (
    <div
      aria-label="Mangal Invest Cast loading animation"
      className="fixed inset-0 z-[100] pointer-events-auto overflow-hidden"
    >
      {/* Top Curtain Panel */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#002E63] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? "-translate-y-full border-b-2 border-[#FF6200]" : "translate-y-0"
        }`}
      />
      {/* Bottom Curtain Panel */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#002E63] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          exiting ? "translate-y-full border-t-2 border-[#FF6200]" : "translate-y-0"
        }`}
      />

      {/* Centered Animated Brand Mark */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 transition-all duration-500 ease-out ${
          exiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
        }`}
      >
        {/* Official Vector Symbol Animation */}
        <svg
          viewBox="100 120 1550 1630"
          className="w-36 h-36 sm:w-44 sm:h-44"
          role="img"
          aria-label="Mangal Invest Cast logo symbol"
        >
          <defs>
            {/* Inverted coordinates because parent uses matrix(1,0,0,-1,...) -> yellow top, orange bottom */}
            <linearGradient id="mangalMoltenDrop" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="12%" stopColor="#FFCC00" />
              <stop offset="100%" stopColor="#FF6200" />
            </linearGradient>
            {/* Pouring reveal mask for the molten drop */}
            <clipPath id="mangalDropReveal">
              <rect x="0" y="0" width="594" height="1115" className="micpl-drop-mask" />
            </clipPath>
          </defs>

          {/* M-Hexagon Mold: draws outline then solidifies white */}
          <g transform="matrix(1,0,0,-1,158.39063,1450.6094)">
            <path d={HEXAGON_PATH} pathLength={1} className="micpl-hex-draw" />
          </g>

          {/* Subtle dark cutout gap matching official dark-bg logo (Guidelines Page 4) */}
          <g transform="matrix(1,0,0,-1,572.834,1692.5703)">
            <path
              d={DROP_PATH}
              fill="#002E63"
              stroke="#002E63"
              strokeWidth="120"
              strokeLinejoin="round"
              className="micpl-drop-cutout"
            />
          </g>

          {/* Molten Drop: pours smoothly top-to-bottom inside the mold */}
          <g transform="matrix(1,0,0,-1,572.834,1692.5703)">
            <g clipPath="url(#mangalDropReveal)">
              <path d={DROP_PATH} fill="url(#mangalMoltenDrop)" className="micpl-drop-fill" />
            </g>
          </g>
        </svg>

        {/* Wordmark Mask Reveal (Guideline Page 13: Fredoka Semibold) */}
        <div className="mt-4 overflow-hidden text-center">
          <p className="font-fredoka text-4xl sm:text-5xl font-semibold tracking-[0.04em] text-[#FFFFFF] leading-none micpl-wordmark-up">
            MANGAL
          </p>
        </div>

        {/* Hairline Accent Divider */}
        <div className="mt-3 w-48 sm:w-56 h-[2px] bg-[#FF6200] origin-center micpl-line-expand" />

        {/* Sub-wordmark (Guideline Page 13: Fredoka Medium, 3% tracking) */}
        <div className="mt-2.5 overflow-hidden text-center">
          <p className="font-fredoka text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-[#FFFFFF] micpl-submark-up">
            Invest Cast Pvt. Ltd.
          </p>
        </div>

        {/* Tagline */}
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-[#FFCC00] micpl-tagline-fade">
          Est. 1965 • The Engineering of Excellence
        </p>
      </div>

      {/* Skip Button */}
      {!exiting && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-[#FFFFFF]/80 hover:text-[#FFFFFF] border border-[#FFFFFF]/25 hover:border-[#FFCC00] rounded transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
}
