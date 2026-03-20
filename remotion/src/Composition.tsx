import {
  AbsoluteFill,
  Easing,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadBebas } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

const { fontFamily: bebas } = loadBebas();
const { fontFamily: inter } = loadInter();

// ── Brand tokens ──────────────────────────────────────────────
const RED = "#cc2000";
const BG = "#000";
const WHITE = "#fff";
const DIM = "#888";

// ── Helpers ───────────────────────────────────────────────────
const easeOut = (
  frame: number,
  from: number,
  to: number,
  v0: number,
  v1: number
) =>
  interpolate(frame, [from, to], [v0, v1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

const clampLerp = (
  frame: number,
  from: number,
  to: number,
  v0: number,
  v1: number
) =>
  interpolate(frame, [from, to], [v0, v1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

// ══════════════════════════════════════════════════════════════
// Scene 1 · Logo Intro  (frames 0–89)
// ══════════════════════════════════════════════════════════════
const LogoIntro: React.FC = () => {
  const frame = useCurrentFrame();

  const logoOpacity = easeOut(frame, 0, 28, 0, 1);
  const logoY = easeOut(frame, 0, 28, 50, 0);
  const glowOpacity = interpolate(frame, [0, 30, 70, 89], [0, 0.6, 0.8, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tagOpacity = easeOut(frame, 44, 68, 0, 1);
  const tagY = easeOut(frame, 44, 68, 14, 0);

  return (
    <AbsoluteFill
      style={{
        background: BG,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 28,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 700,
          height: 700,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, #cc220028 0%, transparent 68%)",
          opacity: glowOpacity,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          fontFamily: bebas,
          fontSize: 148,
          letterSpacing: "0.08em",
          lineHeight: 1,
          opacity: logoOpacity,
          transform: `translateY(${logoY}px)`,
          textShadow: "0 0 80px #cc220055",
          color: WHITE,
        }}
      >
        RED<span style={{ color: RED }}>WAVE</span>
      </div>
      <div
        style={{
          fontFamily: inter,
          fontSize: 22,
          color: DIM,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          opacity: tagOpacity,
          transform: `translateY(${tagY}px)`,
        }}
      >
        RECOVERY SYSTEM
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// Scene 2 · Hook  (frames 90–179)
// ══════════════════════════════════════════════════════════════
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ fps, frame, config: { damping: 14, stiffness: 90 } });
  const s2 = spring({
    fps,
    frame: frame - 14,
    config: { damping: 14, stiffness: 90 },
  });
  const s3 = spring({ fps, frame: frame - 30, config: { damping: 18 } });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 0,
        padding: "0 64px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          fontFamily: inter,
          fontSize: 20,
          color: RED,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
          opacity: s1,
          marginBottom: 16,
        }}
      >
        THE TRUTH IS
      </div>
      <div
        style={{
          fontFamily: bebas,
          fontSize: 128,
          color: WHITE,
          letterSpacing: "0.05em",
          lineHeight: 1,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [30, 0])})`,
        }}
      >
        YOUR WORKOUT
      </div>
      <div
        style={{
          fontFamily: bebas,
          fontSize: 148,
          color: RED,
          letterSpacing: "0.04em",
          lineHeight: 1,
          opacity: Math.max(0, s2),
          transform: `scale(${Math.max(0.6, s2)})`,
          textShadow: "0 0 60px #cc220044",
        }}
      >
        ISN'T DONE
      </div>
      <div
        style={{
          fontFamily: inter,
          fontSize: 28,
          fontWeight: 300,
          color: DIM,
          marginTop: 28,
          opacity: Math.max(0, s3),
          transform: `translateY(${interpolate(Math.max(0, s3), [0, 1], [16, 0])})`,
        }}
      >
        until you recover.
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// Scene 3 · Benefits  (frames 180–449)
// ══════════════════════════════════════════════════════════════
const BENEFITS = [
  {
    title: "Accelerated\nRecovery",
    desc: "Infrared heat penetrates deep into muscle tissue, accelerating cellular repair and cutting recovery time.",
  },
  {
    title: "Less\nSoreness",
    desc: "Red light therapy reduces DOMS — delayed onset muscle soreness — so you come back stronger, sooner.",
  },
  {
    title: "Nervous System\nReset",
    desc: "Structured breathwork shifts your body from fight-or-flight into rest-and-repair mode.",
  },
  {
    title: "Mobility +\nFlexibility",
    desc: "Active Isolated Stretching in infrared heat achieves ROM gains equal to 45+ minutes of static stretching.",
  },
  {
    title: "Mental\nRecovery",
    desc: "174 Hz music, breathwork, and light combine to reduce cortisol and restore clarity after every session.",
  },
];

const BenefitSlide: React.FC<{ benefit: (typeof BENEFITS)[0]; frame: number }> =
  ({ benefit, frame }) => {
    const IN = 14;
    const OUT = 44;
    const DUR = 54;

    const titleOpacity =
      easeOut(frame, 0, IN, 0, 1) - clampLerp(frame, OUT, DUR, 0, 1);
    const titleY = easeOut(frame, 0, IN, 22, 0);
    const descOpacity =
      clampLerp(frame, 8, IN + 8, 0, 1) - clampLerp(frame, OUT, DUR, 0, 1);
    const descY = easeOut(frame, 8, IN + 8, 16, 0);
    const eyeOpacity =
      clampLerp(frame, 6, 20, 0, 1) - clampLerp(frame, OUT + 4, DUR, 0, 1);

    return (
      <AbsoluteFill
        style={{
          background: BG,
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: 24,
          padding: "0 64px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: inter,
            fontSize: 13,
            color: RED,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            opacity: Math.max(0, eyeOpacity),
          }}
        >
          WHY IT WORKS
        </div>
        <div
          style={{
            fontFamily: bebas,
            fontSize: 94,
            color: RED,
            letterSpacing: "0.05em",
            lineHeight: 1.05,
            opacity: Math.max(0, titleOpacity),
            transform: `translateY(${titleY}px)`,
            textShadow: "0 0 50px #cc220030",
            whiteSpace: "pre-line",
          }}
        >
          {benefit.title}
        </div>
        <div
          style={{
            fontFamily: inter,
            fontSize: 30,
            fontWeight: 300,
            color: "#bbb",
            lineHeight: 1.55,
            opacity: Math.max(0, descOpacity),
            transform: `translateY(${descY}px)`,
          }}
        >
          {benefit.desc}
        </div>
      </AbsoluteFill>
    );
  };

const Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  const SLIDE_DUR = 54;
  const idx = Math.min(Math.floor(frame / SLIDE_DUR), BENEFITS.length - 1);
  return <BenefitSlide benefit={BENEFITS[idx]} frame={frame % SLIDE_DUR} />;
};

// ══════════════════════════════════════════════════════════════
// Scene 4 · "30 Minutes"  (frames 450–539)
// ══════════════════════════════════════════════════════════════
const ThirtyMinutes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const numSpring = spring({ fps, frame, config: { damping: 12, stiffness: 60 } });
  const minOpacity = easeOut(frame, 22, 44, 0, 1);
  const subOpacity = easeOut(frame, 36, 58, 0, 1);

  return (
    <AbsoluteFill
      style={{
        background: BG,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 0,
        padding: "0 64px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, #cc220030 0%, transparent 65%)",
          opacity: numSpring * 0.8,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          fontFamily: bebas,
          fontSize: 300,
          color: RED,
          lineHeight: 0.85,
          opacity: numSpring,
          transform: `scale(${interpolate(numSpring, [0, 1], [0.5, 1])})`,
          textShadow: "0 0 120px #cc220055",
        }}
      >
        30
      </div>
      <div
        style={{
          fontFamily: bebas,
          fontSize: 68,
          color: WHITE,
          letterSpacing: "0.14em",
          opacity: minOpacity,
          marginTop: 4,
        }}
      >
        MINUTES
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          marginTop: 36,
          opacity: subOpacity,
        }}
      >
        <div style={{ width: 48, height: 1, background: RED }} />
        <div
          style={{
            fontFamily: inter,
            fontSize: 20,
            color: DIM,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
          }}
        >
          5 PHASES · FULL RECOVERY
        </div>
        <div style={{ width: 48, height: 1, background: RED }} />
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// Scene 5 · Phase Cards  (frames 540–809)
// ══════════════════════════════════════════════════════════════
const PHASES = [
  {
    num: "01",
    time: "2 MIN",
    name: "Nervous System\nReset",
    desc: "Controlled breathing to shift from training mode into recovery. Eyes closed. Just breathe.",
  },
  {
    num: "02",
    time: "8 MIN",
    name: "SMFR +\nMobility",
    desc: "Foam roller. 6 areas, 60 seconds each. Roll slowly, breathe into the pressure.",
  },
  {
    num: "03",
    time: "1 MIN",
    name: "Spinal\nDecompression",
    desc: "Dead hang from the bar. Let gravity decompress your spine.",
  },
  {
    num: "04",
    time: "11 MIN",
    name: "AIS +\nFlexibility",
    desc: "Active isolated stretching — 9 blocks, 6 reps each, plus a 20s static hold.",
  },
  {
    num: "05",
    time: "4 MIN",
    name: "IR Recovery\nBreathing",
    desc: "Diaphragmatic breathing while infrared and red light absorb. The light does the rest.",
  },
];

const PhaseCard: React.FC<{
  phase: (typeof PHASES)[0];
  frame: number;
  isLast: boolean;
}> = ({ phase, frame, isLast }) => {
  const IN = 14;
  const OUT = 44;
  const DUR = 54;

  const cardOpacity =
    easeOut(frame, 0, IN, 0, 1) - (isLast ? 0 : clampLerp(frame, OUT, DUR, 0, 1));
  const cardY = easeOut(frame, 0, IN, 50, 0);

  return (
    <AbsoluteFill
      style={{
        background: BG,
        alignItems: "center",
        justifyContent: "center",
        padding: "0 56px",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 540,
          height: 540,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, #cc220016 0%, transparent 68%)",
          opacity: Math.max(0, cardOpacity),
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          opacity: Math.max(0, cardOpacity),
          transform: `translateY(${cardY}px)`,
          background: "#080808",
          border: "1.5px solid #cc200044",
          borderRadius: 22,
          padding: "52px 52px",
          width: "100%",
          boxShadow: "0 0 60px #cc220018",
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: inter,
              fontSize: 13,
              color: RED,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            PHASE {phase.num}
          </div>
          <div
            style={{
              fontFamily: bebas,
              fontSize: 30,
              color: RED,
              letterSpacing: "0.12em",
            }}
          >
            {phase.time}
          </div>
        </div>
        <div style={{ height: 1, background: "#1a1a1a" }} />
        <div
          style={{
            fontFamily: bebas,
            fontSize: 76,
            color: WHITE,
            letterSpacing: "0.04em",
            lineHeight: 1.05,
            whiteSpace: "pre-line",
          }}
        >
          {phase.name}
        </div>
        <div
          style={{
            fontFamily: inter,
            fontSize: 26,
            fontWeight: 300,
            color: DIM,
            lineHeight: 1.55,
          }}
        >
          {phase.desc}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const PhasesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const SLIDE_DUR = 54;
  const idx = Math.min(Math.floor(frame / SLIDE_DUR), PHASES.length - 1);
  return (
    <PhaseCard
      phase={PHASES[idx]}
      frame={frame % SLIDE_DUR}
      isLast={idx === PHASES.length - 1}
    />
  );
};

// ══════════════════════════════════════════════════════════════
// Scene 6 · CTA  (frames 810–899)
// ══════════════════════════════════════════════════════════════
const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const s1 = spring({ fps, frame, config: { damping: 14, stiffness: 80 } });
  const s2 = spring({ fps, frame: frame - 14, config: { damping: 14 } });
  const s3 = spring({ fps, frame: frame - 28, config: { damping: 18 } });
  const s4 = spring({ fps, frame: frame - 44, config: { damping: 20 } });

  const glowOpacity = interpolate(frame, [0, 30, 60, 89], [0, 0.5, 0.7, 0.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: BG,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 12,
        padding: "0 64px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 720,
          height: 720,
          borderRadius: "50%",
          background: "radial-gradient(ellipse, #cc220024 0%, transparent 65%)",
          opacity: glowOpacity,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          fontFamily: inter,
          fontSize: 16,
          color: RED,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          opacity: s1,
          marginBottom: 8,
        }}
      >
        START YOUR RECOVERY
      </div>
      <div
        style={{
          fontFamily: bebas,
          fontSize: 156,
          color: WHITE,
          letterSpacing: "0.04em",
          lineHeight: 0.92,
          opacity: s1,
          transform: `translateY(${interpolate(s1, [0, 1], [32, 0])})`,
          textShadow: "0 0 80px #cc220033",
        }}
      >
        FULL
        <br />
        <span style={{ color: RED }}>RECOVERY</span>
      </div>
      <div
        style={{
          fontFamily: inter,
          fontSize: 24,
          color: "#bbb",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          opacity: Math.max(0, s2),
          marginTop: 12,
        }}
      >
        every session. every time.
      </div>
      <div
        style={{
          width: interpolate(Math.max(0, s3), [0, 1], [0, 200]),
          height: 1,
          background: RED,
          marginTop: 24,
          opacity: Math.max(0, s3),
        }}
      />
      <div
        style={{
          fontFamily: bebas,
          fontSize: 80,
          letterSpacing: "0.1em",
          color: WHITE,
          opacity: Math.max(0, s4),
          transform: `translateY(${interpolate(Math.max(0, s4), [0, 1], [20, 0])})`,
          marginTop: 12,
        }}
      >
        RED<span style={{ color: RED }}>WAVE</span>
      </div>
    </AbsoluteFill>
  );
};

// ══════════════════════════════════════════════════════════════
// Root composition
// ══════════════════════════════════════════════════════════════
export const MyComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence from={0} durationInFrames={90}>
        <LogoIntro />
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <Hook />
      </Sequence>
      <Sequence from={180} durationInFrames={270}>
        <Benefits />
      </Sequence>
      <Sequence from={450} durationInFrames={90}>
        <ThirtyMinutes />
      </Sequence>
      <Sequence from={540} durationInFrames={270}>
        <PhasesScene />
      </Sequence>
      <Sequence from={810} durationInFrames={90}>
        <CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
