"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";
import type { LanguageCode } from "@/content/types";

/* Original layered landscapes, one per language world, plus "home" for shared pages.
   Every layer is tinted from the world's colour (--c) in learning-era.css. */

export type ScapeName = LanguageCode | "home";

const windows = (x: number, y: number, cols: number, rows: number, dx = 16, dy = 20) =>
  Array.from({ length: cols * rows }, (_, i) => (
    <rect key={i} className={`sc-win ${(i * 7 + x) % 3 === 0 ? "off" : ""}`} x={x + (i % cols) * dx} y={y + Math.floor(i / cols) * dy} width="6" height="9" rx="1" />
  ));

/** A tiered tower with curved eaves. */
function Pagoda({ x, y, tiers = 4, w = 90 }: { x: number; y: number; tiers?: number; w?: number }) {
  return (
    <g>
      {Array.from({ length: tiers }, (_, i) => {
        const half = (w - i * 14) / 2;
        const top = y - (i + 1) * 40;
        return (
          <g key={i}>
            <rect x={x - half * 0.6} y={top + 12} width={half * 1.2} height="30" />
            <path d={`M${x - half - 12} ${top + 14}Q${x - half * 0.6} ${top + 10} ${x - half * 0.45} ${top - 4}H${x + half * 0.45}Q${x + half * 0.6} ${top + 10} ${x + half + 12} ${top + 14}Z`} />
            <rect className="sc-win" x={x - 4} y={top + 20} width="8" height="12" rx="1" />
          </g>
        );
      })}
      <rect x={x - 2} y={y - tiers * 40 - 34} width="4" height="34" />
    </g>
  );
}

const SCENES: Record<ScapeName, { far: React.ReactNode; mid: React.ReactNode; near: React.ReactNode }> = {
  ja: {
    far: (
      <>
        <path d="M560 420 830 130Q865 104 900 130L1190 420Z" />
        <path className="sc-snow" d="M776 188 830 130Q865 104 900 130L956 186 924 176 902 200 872 178 842 204 812 180Z" />
        <path d="M0 420V330Q180 250 380 330T760 420Z" />
      </>
    ),
    mid: (
      <>
        <path d="M0 420V372Q240 310 520 366T1040 350T1440 330V420Z" />
        <Pagoda x={1230} y={350} tiers={5} w={104} />
      </>
    ),
    near: (
      <>
        <path d="M0 420V398Q360 352 720 392T1440 380V420Z" />
        <path d="M150 238Q250 254 350 238L354 256Q250 270 146 256ZM166 282H334V296H166ZM184 262H202L198 392H178ZM298 262H316L322 392H302ZM243 262H257V286H243Z" />
        <g className="sc-bloom">
          <circle cx="1020" cy="318" r="34" />
          <circle cx="1056" cy="300" r="40" />
          <circle cx="1094" cy="322" r="32" />
        </g>
        <path d="M1050 392 1054 330 1036 312 1058 322 1078 306 1064 334 1068 392Z" />
      </>
    ),
  },
  ko: {
    far: (
      <>
        <path d="M0 420V300L150 210 270 280 430 170 600 290 760 200 940 300 1110 190 1270 280 1440 210V420Z" />
        <path d="M1096 196 1102 100H1118L1124 196ZM1090 96H1130L1124 74H1096ZM1108 74 1110 24 1112 74Z" />
      </>
    ),
    mid: (
      <>
        <path d="M0 420V360Q220 300 460 350T960 340T1440 350V420Z" />
        <path d="M770 262Q900 250 930 218H1150Q1180 250 1310 262L1290 282H790ZM820 282H1260V352H820ZM850 214Q960 206 984 180H1096Q1120 206 1230 214L1216 228H864Z" />
        {windows(860, 298, 24, 1, 16)}
      </>
    ),
    near: (
      <>
        <path d="M0 420V392Q300 356 700 390T1440 384V420Z" />
        <path d="M70 330Q150 324 180 296H320Q350 324 430 330L416 346H84ZM104 346H396V396H104Z" />
        {windows(130, 356, 15, 1, 17)}
      </>
    ),
  },
  fr: {
    far: (
      <>
        <path d="M0 420V330H90V300L110 280H210L230 300V340H330V310L350 288H470L490 310V350H640V320L660 300H760L780 320V420ZM960 420V330L980 306H1100L1120 330V310L1140 288H1260L1280 310V340H1440V420Z" />
        {windows(120, 306, 6, 2)}
        {windows(362, 316, 7, 2)}
        {windows(1150, 316, 6, 2)}
      </>
    ),
    mid: (
      <>
        <path d="M0 420V376Q400 350 800 372T1440 360V420Z" />
        <path
          fillRule="evenodd"
          d="M866 372Q908 300 918 204L926 84H934L942 204Q952 300 994 372H964Q960 338 930 338T896 372ZM922 214 914 266H946L938 214ZM910 284 902 316H958L950 284Z"
        />
        <path d="M906 270H954V280H906ZM914 204H946V211H914ZM929 50H931V86H929Z" />
      </>
    ),
    near: (
      <>
        <path d="M0 420V396H1440V420Z" />
        <path d="M60 300H330V396H60ZM46 286 70 262H320L344 286Z" />
        <path className="sc-awn" d="M50 316H340L352 340H38Z" />
        {windows(80, 350, 15, 1, 16)}
        <path d="M1206 396V270H1212V396ZM1196 270 1200 246H1218L1222 270ZM1192 396H1226V390H1192Z" />
        <circle className="sc-win" cx="1209" cy="258" r="6" />
      </>
    ),
  },
  es: {
    far: (
      <>
        <path d="M0 420V320Q200 230 420 300T860 290T1200 260T1440 300V420Z" />
      </>
    ),
    mid: (
      <>
        <path
          fillRule="evenodd"
          d={`M0 296H760V420H0Z${Array.from({ length: 9 }, (_, i) => {
            const x = 18 + i * 82;
            return `M${x} 420V356A29 29 0 0 1 ${x + 58} 356V420Z`;
          }).join("")}`}
        />
        <path d="M0 284H772V296H0ZM980 420V200H1060V420ZM970 200H1070L1020 140ZM1016 118H1024V142H1016ZM1060 300H1300V420H1060ZM1050 300 1180 250 1310 300Z" />
        <path className="sc-win" d="M1004 256V232A16 16 0 0 1 1036 232V256Z" />
        <circle className="sc-win" cx="1180" cy="284" r="9" />
        {windows(1090, 330, 12, 1, 16)}
      </>
    ),
    near: (
      <>
        <path d="M0 420V400Q400 370 800 394T1440 386V420Z" />
        <path d="M1360 396Q1352 330 1364 272L1370 272Q1364 330 1374 396ZM1366 274Q1320 248 1290 282 1330 262 1364 280ZM1366 274Q1340 226 1300 232 1344 238 1364 278ZM1368 274Q1390 222 1430 236 1390 240 1368 280ZM1368 274Q1410 252 1440 286 1400 264 1368 280Z" />
        <path d="M118 396Q124 350 114 304L120 304Q132 350 130 396ZM117 306Q78 284 50 314 86 296 116 312ZM117 306Q96 262 60 268 100 274 116 310ZM118 306Q140 258 178 270 140 276 118 312ZM118 306Q158 286 186 318 150 296 118 312Z" />
      </>
    ),
  },
  zh: {
    far: (
      <>
        <path d="M0 420V300Q60 150 120 170T220 330Q270 210 320 220T420 350Q500 130 570 140T690 340Q760 200 820 210T930 350Q1010 120 1080 130T1200 340Q1270 210 1330 220T1440 320V420Z" />
      </>
    ),
    mid: (
      <>
        <path d="M0 420V360Q200 290 420 340T860 330T1440 320V420Z" />
        <path d="M0 360Q200 290 420 340T860 330L980 326V312H966V304H980V312H996V304H1010V312H1026V304H1040V322L1440 306V420H0Z" />
        <path d="M600 332V268H586V256H598V264H612V256H626V264H640V256H654V264H668V256H682V268H668V332Z" />
        <path className="sc-win" d="M626 300V292A8 8 0 0 1 642 292V300Z" />
      </>
    ),
    near: (
      <>
        <path d="M0 420V396Q340 356 760 392T1440 382V420Z" />
        <Pagoda x={1220} y={392} tiers={5} w={110} />
        <g className="sc-bloom">
          <ellipse cx="150" cy="250" rx="24" ry="19" />
          <ellipse cx="230" cy="290" rx="18" ry="14" />
          <ellipse cx="80" cy="310" rx="14" ry="11" />
        </g>
      </>
    ),
  },
  en: {
    far: (
      <>
        <path d="M0 420V320H70V280H130V330H190V250H250V310H330V270H400V330H470V300H540V340H620V260H690V320H770V290H830V340H900V280H960V230L985 190 1010 230V320H1080V270H1150V330H1230V290H1300V340H1370V300H1440V420Z" />
        {windows(198, 262, 3, 3)}
        {windows(628, 272, 4, 3)}
        {windows(1088, 282, 4, 2)}
      </>
    ),
    mid: (
      <>
        <path d="M0 420V372H1440V420Z" />
        <path d="M900 372V160H956V372ZM892 160H964V148H892ZM900 148 928 84 956 148ZM926 62H930V88H926ZM956 300H1240V372H956ZM980 300V276H990V300ZM1030 300V276H1040V300ZM1080 300V276H1090V300ZM1130 300V276H1140V300ZM1180 300V276H1190V300Z" />
        <circle className="sc-win" cx="928" cy="186" r="17" />
        {windows(976, 318, 16, 2, 16)}
        <g fill="none" className="sc-line">
          <circle cx="1340" cy="286" r="80" />
          <path d="M1340 206V366M1260 286H1420M1283 229 1397 343M1397 229 1283 343M1340 286 1306 380M1340 286 1374 380" />
        </g>
      </>
    ),
    near: (
      <>
        <path d="M0 420V398H1440V420Z" />
        <path d="M110 398V268H160V398ZM104 268H166L135 226ZM410 398V268H460V398ZM404 268H466L435 226ZM0 344H560V356H0ZM160 290H410V300H160Z" />
        <path fill="none" className="sc-line" d="M0 344Q70 336 110 276M160 276 180 290M460 276Q500 336 560 344" />
        {windows(124, 290, 2, 3)}
        {windows(424, 290, 2, 3)}
      </>
    ),
  },
  home: {
    far: <path d="M0 420V320Q180 220 380 290T800 270T1160 240T1440 300V420Z" />,
    mid: <path d="M0 420V360Q260 280 540 344T1040 320T1440 340V420Z" />,
    near: <path d="M0 420V396Q340 350 760 390T1440 376V420Z" />,
  },
};

function Layer({ x, depth, className, children }: { x: MotionValue<number>; depth: number; className: string; children: React.ReactNode }) {
  const tx = useTransform(x, (v) => v * depth);
  return (
    <motion.svg className={`sc-layer ${className}`} viewBox="0 0 1440 420" preserveAspectRatio="xMidYMax slice" style={{ x: tx }}>
      {children}
    </motion.svg>
  );
}

/** The landscape behind a page: stars, a glowing moon and three layers that shift with the pointer. */
export function Scape({ name, fixed = false }: { name: ScapeName; fixed?: boolean }) {
  const still = useReducedMotion();
  const raw = useMotionValue(0);
  const x = useSpring(raw, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (still) return;
    const move = (e: PointerEvent) => raw.set(0.5 - e.clientX / window.innerWidth);
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [raw, still]);
  const s = SCENES[name];
  return (
    <div className={`scape ${fixed ? "fixed" : ""}`} aria-hidden="true">
      <span className="sc-stars" />
      <span className="sc-moon" />
      <Layer x={x} depth={18} className="far">{s.far}</Layer>
      <Layer x={x} depth={40} className="mid">{s.mid}</Layer>
      <Layer x={x} depth={70} className="near">{s.near}</Layer>
    </div>
  );
}

/** The home page's letter tiles as light CSS shapes, drifting at the edges of a page. */
export function TileField({ tiles }: { tiles: { ch: string; color?: string; lang?: string }[] }) {
  return (
    <div className="tile-field" aria-hidden="true">
      {tiles.map((t, i) => (
        <span key={i} lang={t.lang} style={{ "--i": i, ...(t.color ? { background: t.color } : {}) } as React.CSSProperties}>
          {t.ch}
        </span>
      ))}
    </div>
  );
}
