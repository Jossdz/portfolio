import { useState } from "react";
import s from "./LogoStage.module.css";

const MAX_TILT = 28; // degrees across the whole stage

/** Dark stage with a floating 3D logo that tilts toward the cursor. */
export function LogoStage({ src }: { src: string }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  return (
    <div
      className={s.stage}
      onMouseMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        setTilt({
          ry: ((e.clientX - b.left) / b.width - 0.5) * MAX_TILT,
          rx: -((e.clientY - b.top) / b.height - 0.5) * MAX_TILT,
        });
      }}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
    >
      <div
        className={s.tilt}
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <div className={s.float}>
          <img src={src} alt="" className={s.logo} />
        </div>
      </div>
      <div aria-hidden="true" className={s.shadow} />
    </div>
  );
}
