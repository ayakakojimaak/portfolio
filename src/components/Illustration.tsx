import type { CSSProperties } from "react";
import styles from "./Illustration.module.scss";

// Real length of each <path> (in order). Used only to time the drawing; the CSS itself is length-independent (pathLength={1}).
const PATH_LENGTHS = [923, 1557, 1617, 52];
const SPEED = 900; // user units per second: the "pen" moves at a constant speed across all lines
const MIN_DURATION = 0.4; // seconds, so very short strokes are still visible
const OVERLAP = 0.1; // seconds: the next stroke starts just before the previous one ends, so there is no pause
const START_DELAY = 0.2;

// Strokes are drawn one after another: each starts when the previous one is (almost) done.
const timings = PATH_LENGTHS.reduce<CSSProperties[]>((acc, length, i) => {
  const duration = Math.max(length / SPEED, MIN_DURATION);
  const prev = acc[i - 1];
  const start = prev ? parseFloat(String(prev.animationDelay)) + parseFloat(String(prev.animationDuration)) - OVERLAP : START_DELAY;
  acc.push({ animationDuration: `${duration.toFixed(2)}s`, animationDelay: `${start.toFixed(2)}s` });
  return acc;
}, []);

const Illustration: React.FC = () => {
  return (
    <svg
      className={styles.illustration}
      data-name="illustration"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 841.5 474">
      <g>
        <path
          className={styles.line} pathLength={1} style={timings[0]}
          d="M381.1,174.07c-49.37-20.98-118.48-6.17-166-6.55s-38.88-13.2-22.83-16.9c0,0,17.28-6.17,30.85,9.87,13.58,16.05,26.88,9.51,26.88,9.51,8,2,11.38-8.27,11.38-8.27,6.17,0,12.35,0,17.28-2.47,4.94-2.47-.08-7.25-2.47-8.64-6.19-3.62-13.57-1.24-13.57-3.71s17.28-17.27,29.62-16.04c12.34,1.23,25.92,7.41,38.26,14.81,12.34,7.41,22.21,0,24.68-1.23,2.47-1.24,0-12.35,0-17.28s2.47-3.71,3.71-16.05c1.23-12.34-7.41-25.92-3.71-32.09,3.71-6.17,15.23-17.89,15.23-17.89-.82-5.56-36.21,3.08-47.32,5.55-11.1,2.47-23.09-9.69-45.66-13.57-14.8-2.55-30.27-17.26-70.35-24.69-40.08-7.43-84.54,16.31-121.53,0C48.55,12.13.5.5.5.5"
        />
        <path
          className={styles.line} pathLength={1} style={timings[1]}
          d="M355.18,260.46c-3.18-1.46-3.29-23.79-3.18-28.46.21-8.7,1.95-24.61,10.75-24.61s7.66,12.39,7.66,12.39c-.41,5.22,4.52,3.66,8.22,4.89,3.71,1.23,3.71-13.58,1.24-14.81-9.11-4.55-3.71-17.28-3.71-17.28,14.81-81.46,81.46-91.33,112.32-85.16,0,0,72.81-13.58,114.78,33.32,41.96,46.9,18.74,108.26,66.64,185.13,18.83,30.22,35.8,72.82,12.35,95.04-23.45,22.21-18.84-23.22,2.47-81.46,18.51-50.6-29.63,70.35-98.74,102.44-26.23,12.18-69.12,14.81-16.05-40.73,53.08-55.54-104.51-20.15-72.81-9.87,133.29,43.19,75.93-24.39,213.51,54.3,48.05,27.48,130.37,4.41,130.37,4.41"
        />
        <path
          className={styles.line} pathLength={1} style={timings[2]}
          d="M372.46,223.44l3.02.26c1.79-9.6,6.86-12.61,6.86-12.61,2.46-3.7,3.7-22.21,3.7-22.21,0,0,3.7,18.51,11.11,18.51s10.58.86,17.27-25.92c7.41-29.62-7.33,12-8.63,18.52-1.24,6.17,0,9.87,2.46,11.1,17.13,8.56,76.54-62.6,65.42-61.71s-29.62,53.07-29.62,71.59,5.22,59.95,45.49,87.3c15.87,10.78,44.6,74.38,6.85,115.48-37.75,41.1-57.28-2.84-75.57,5.1-18.28,7.93-18.74,17.98-8.86,11.81,120.81-75.51,85.16-181.43,55.54-193.77l-71.59-13.58c-2.47,24.68-4.94,39.49-16.04,41.96-11.11,2.47-5.77-48.75-5.77-48.75,0,0-.4.62.83-5.55,2.07-10.33,3.7,11.1-4.94,22.21,0,0-11.1,12.34-14.81,19.75-3.7,7.41,15.92,22.89,20.3,21.93,4.39-.95.5-2.89-5.49-5.89-4.93-2.46-4.93,8.64-13.57,14.82-8.64,6.17,18.44,20.18,20.94,23.04s-13.54-16.87-17.24-15.64-10.33,11.73-4.94,16.05c6.17,4.93.54,15.64,0,17.27-2.22,6.71-6.24,12.56,4.94,22.22,11.88,10.27,97.5-2.47,69.11,6.17-28.38,8.64-63.03-12.5-48.13-3.7,14.9,8.8,31.9,11.8,47.9,29.8,6.29,7.08,31,30,22.45,47.95-3.56,7.48-20.35,36.55-20.35,36.55"
        />
        <path className={styles.line} pathLength={1} style={timings[3]} d="M319.39,83.97s4.12-12.34,29.62-12.34c4.94,0-6.13,11.25-4.94,16.04" />
      </g>
    </svg>
  );
};

export default Illustration;
