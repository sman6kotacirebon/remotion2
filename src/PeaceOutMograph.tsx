import React from 'react';
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  Easing,
} from 'remotion';

// --- KONFIGURASI TIMING LIRIK (Dalam detik, sesuaikan dengan beat MP3 kamu) ---
const LYRICS_DATA = [
  // SCENE 1: Scattered Profile UI (0s - 7.5s)
  { scene: 1, start: 0.3, end: 2.0, text: 'Its time to go girl peace out' },
  { scene: 1, start: 2.0, end: 3.8, text: 'Shawty why u crash out' },
  { scene: 1, start: 3.8, end: 5.6, text: 'I can see it in your eyes' },
  { scene: 1, start: 5.6, end: 7.5, text: 'U dont want me on your side' },

  // SCENE 2: Spotify Popular List (7.5s - 15.5s)
  { scene: 2, start: 7.5, end: 9.3, text: 'Ur body is my fantasy', plays: '2,714,680,385' },
  { scene: 2, start: 9.3, end: 11.1, text: 'Drown my night in hennesy', plays: '1,990,828,231' },
  { scene: 2, start: 11.1, end: 13.0, text: 'All these bicthes on side', plays: '1,039,443,768' },
  { scene: 2, start: 13.0, end: 15.5, text: 'But u know u got my heart', plays: '1,714,522,863' },

  // SCENE 3: Instagram Post & Caption Zoom (15.5s - 22.0s)
  { scene: 3, start: 15.5, end: 17.5, text: 'Yeah i know what u like And u know what i need yeah' },
  { scene: 3, start: 17.5, end: 19.2, text: 'Blow me some kiss yeah Kiss yeah — I need that' },
  { scene: 3, start: 19.2, end: 20.6, text: 'I need that need that Blow me some kiss yeah' },
  { scene: 3, start: 20.6, end: 22.0, text: 'U know girl i love you too But i got things to do... wait till i meet u' },
];

const KineticWords: React.FC<{
  text: string;
  startFrame: number;
  endFrame: number;
  highlightColor?: string;
  baseColor?: string;
  fontSize?: number;
}> = ({
  text,
  startFrame,
  endFrame,
  highlightColor = '#F8FAFC',
  baseColor = '#94A3B8',
  fontSize = 58,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  const duration = Math.max(1, endFrame - startFrame);
  const stagger = Math.min(4, Math.floor((duration * 0.55) / Math.max(1, words.length)));

  const exitOpacity = interpolate(frame, [endFrame - 8, endFrame], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '14px 18px',
        opacity: exitOpacity,
        padding: '0 60px',
      }}
    >
      {words.map((word, idx) => {
        const wordStart = startFrame + idx * stagger;
        const progress = spring({
          frame: frame - wordStart,
          fps,
          config: { damping: 16, stiffness: 140, mass: 0.8 },
        });

        const translateY = interpolate(progress, [0, 1], [36, 0]);
        const scale = interpolate(progress, [0, 1], [0.88, 1]);
        const blur = interpolate(progress, [0, 0.7, 1], [8, 1, 0]);
        const isActive = frame >= wordStart;

        return (
          <span
            key={idx}
            style={{
              fontSize,
              fontWeight: 700,
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
              letterSpacing: '-0.03em',
              color: isActive ? highlightColor : baseColor,
              transform: `translateY(${translateY}px) scale(${scale})`,
              opacity: progress,
              filter: `blur(${blur}px)`,
              textShadow: isActive ? '0 8px 28px rgba(0, 0, 0, 0.65)' : 'none',
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

const AudioWaveform: React.FC = () => {
  const frame = useCurrentFrame();
  const bars = 38;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 130,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        height: 44,
        opacity: 0.75,
        zIndex: 50,
      }}
    >
      {Array.from({ length: bars }).map((_, i) => {
        const distanceFromCenter = Math.abs(i - bars / 2) / (bars / 2);
        const envelope = 1 - distanceFromCenter * 0.75;
        const wave =
          Math.sin(frame * 0.28 + i * 0.65) * 0.5 +
          Math.cos(frame * 0.17 - i * 0.9) * 0.5;
        const height = Math.max(4, (14 + wave * 24) * envelope);

        return (
          <div
            key={i}
            style={{
              width: 3,
              height,
              borderRadius: 99,
              backgroundColor: i % 3 === 0 ? '#38BDF8' : '#E2E8F0',
              opacity: 0.4 + envelope * 0.6,
            }}
          />
        );
      })}
    </div>
  );
};

export const PeaceOutMograph: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scene1End = Math.round(7.5 * fps);
  const scene2End = Math.round(15.5 * fps);

  const transition1to2 = spring({
    frame: frame - (scene1End - 12),
    fps,
    config: { damping: 18, stiffness: 110, mass: 1 },
  });

  const floatX = Math.sin(frame * 0.025) * 18;
  const floatY = Math.cos(frame * 0.02) * 14;
  const floatRotate = Math.sin(frame * 0.018) * 1.4;

  const renderScene1 = () => {
    const activeLine = LYRICS_DATA.find(
      (l) => l.scene === 1 && frame >= l.start * fps && frame < l.end * fps
    );

    const exitScale = interpolate(transition1to2, [0, 1], [1, 2.4]);
    const exitBlur = interpolate(transition1to2, [0, 0.5, 1], [0, 14, 0]);
    const exitOpacity = interpolate(transition1to2, [0, 0.85], [1, 0], {
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill
        style={{
          opacity: exitOpacity,
          transform: `scale(${exitScale}) translate(${floatX}px, ${floatY}px) rotate(${floatRotate}deg)`,
          filter: `blur(${exitBlur}px)`,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 290 + Math.sin(frame * 0.04) * 12,
            left: 110,
            background: 'rgba(30, 41, 59, 0.65)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(148, 163, 184, 0.18)',
            borderRadius: 20,
            padding: '14px 24px',
            transform: 'rotate(-8deg)',
            color: '#CBD5E1',
            fontSize: 24,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          🎵 PeaceOut (Speed up) • 02:14
        </div>

        <div
          style={{
            position: 'absolute',
            top: 410 + Math.cos(frame * 0.035) * 15,
            right: 90,
            textAlign: 'center',
            transform: 'rotate(11deg)',
            color: '#94A3B8',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 700, color: '#F1F5F9' }}>1.195</div>
          <div style={{ fontSize: 20 }}>memories left</div>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 430 + Math.sin(frame * 0.03) * 14,
            left: 95,
            background: 'rgba(15, 23, 42, 0.75)',
            border: '1px solid rgba(148, 163, 184, 0.15)',
            borderRadius: 16,
            padding: '16px 34px',
            transform: 'rotate(-5deg)',
            color: '#94A3B8',
            fontSize: 26,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          Edit feelings • Offline
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: 360 + Math.cos(frame * 0.04) * 10,
            right: 85,
            background: 'rgba(30, 41, 59, 0.55)',
            border: '1px solid rgba(56, 189, 248, 0.2)',
            borderRadius: 18,
            padding: '16px 26px',
            transform: 'rotate(7deg)',
            color: '#64748B',
            fontSize: 22,
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <div style={{ color: '#E2E8F0', fontWeight: 600 }}>Last Seen</div>
          <div>↗ 02:47 AM — still thinking of u</div>
        </div>

        {[
          { x: 240, y: 650, s: 8 },
          { x: 820, y: 720, s: 12 },
          { x: 320, y: 1210, s: 10 },
          { x: 760, y: 1150, s: 7 },
        ].map((dot, idx) => (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: dot.x + Math.sin(frame * 0.05 + idx) * 20,
              top: dot.y + Math.cos(frame * 0.04 + idx) * 20,
              width: dot.s,
              height: dot.s,
              borderRadius: '50%',
              backgroundColor: 'rgba(148, 163, 184, 0.35)',
            }}
          />
        ))}

        <div style={{ zIndex: 10 }}>
          {activeLine && (
            <KineticWords
              key={activeLine.text}
              text={activeLine.text}
              startFrame={Math.round(activeLine.start * fps)}
              endFrame={Math.round(activeLine.end * fps)}
              fontSize={64}
            />
          )}
        </div>
      </AbsoluteFill>
    );
  };

  const renderScene2 = () => {
    const tracks = LYRICS_DATA.filter((l) => l.scene === 2);

    const activeIdx = tracks.findIndex(
      (t) => frame >= t.start * fps && frame < t.end * fps
    );
    const cameraPanY = interpolate(
      frame,
      [scene1End, scene2End],
      [60, -140],
      { easing: Easing.inOut(Easing.ease) }
    );

    const enterScale = interpolate(transition1to2, [0, 1], [0.65, 1.06]);
    const enterOpacity = interpolate(transition1to2, [0, 0.3], [0, 1], {
      extrapolateRight: 'clamp',
    });

    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#121212',
          padding: '180px 64px',
          boxSizing: 'border-box',
          opacity: enterOpacity,
          transform: `scale(${enterScale}) translateY(${cameraPanY}px) rotate(-2.5deg)`,
          fontFamily: "'Inter', sans-serif",
          color: '#FFFFFF',
        }}
      >
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 42 }}>
          <span
            style={{
              fontSize: 30,
              fontWeight: 700,
              borderBottom: '4px solid #1DB954',
              paddingBottom: 8,
            }}
          >
            Music
          </span>
          <span style={{ fontSize: 30, color: '#A7A7A7', fontWeight: 600 }}>Clips</span>
          <span style={{ fontSize: 30, color: '#A7A7A7', fontWeight: 600 }}>Memories</span>
        </div>

        <div style={{ fontSize: 44, fontWeight: 800, marginBottom: 38, letterSpacing: '-0.02em' }}>
          Popular
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 44 }}>
          {tracks.map((track, idx) => {
            const isCurrent = idx === activeIdx;
            const isPast = activeIdx > idx || frame >= scene2End;
            const rowProgress = spring({
              frame: frame - Math.round(track.start * fps),
              fps,
              config: { damping: 16, stiffness: 130 },
            });

            const activeScale = isCurrent
              ? interpolate(rowProgress, [0, 1], [0.96, 1.04])
              : 1;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 28,
                  transform: `scale(${activeScale}) translateX(${isCurrent ? 12 : 0}px)`,
                  opacity: isCurrent || isPast ? 1 : 0.45,
                  transition: 'opacity 0.2s ease',
                }}
              >
                <div
                  style={{
                    width: 34,
                    fontSize: 30,
                    fontWeight: 600,
                    color: isCurrent ? '#1DB954' : '#A7A7A7',
                    textAlign: 'center',
                  }}
                >
                  {idx + 1}
                </div>

                <div
                  style={{
                    width: 112,
                    height: 112,
                    borderRadius: 12,
                    background:
                      idx % 2 === 0
                        ? 'linear-gradient(135deg, #1E293B, #0F172A)'
                        : 'linear-gradient(135deg, #31102F, #1E1B4B)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 18,
                    fontWeight: 700,
                    color: '#94A3B8',
                    boxShadow: isCurrent ? '0 10px 30px rgba(29, 185, 84, 0.25)' : 'none',
                  }}
                >
                  PEACE
                </div>

                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 700,
                      color: isCurrent || isPast ? '#1DB954' : '#FFFFFF',
                      textShadow: isCurrent ? '0 0 24px rgba(29, 185, 84, 0.55)' : 'none',
                      marginBottom: 8,
                    }}
                  >
                    {track.text}
                  </div>
                  <div style={{ fontSize: 28, color: '#A7A7A7', fontWeight: 500 }}>
                    {track.plays}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderScene3 = () => {
    const scene3Lyrics = LYRICS_DATA.filter((l) => l.scene === 3);
    const activeCaption =
      scene3Lyrics.find((l) => frame >= l.start * fps && frame < l.end * fps) ||
      scene3Lyrics[scene3Lyrics.length - 1];

    const cardScale = interpolate(
      frame,
      [scene2End, scene2End + 45, scene2End + 180, scene2End + 360],
      [1.35, 0.86, 0.92, 1.48],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }
    );

    const cardTranslateY = interpolate(
      frame,
      [scene2End, scene2End + 180, scene2End + 360],
      [0, -40, -340],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic) }
    );

    const cardRotate = interpolate(
      frame,
      [scene2End, scene2End + 180, scene2End + 360],
      [-2.5, -1.8, 0],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    return (
      <AbsoluteFill
        style={{
          backgroundColor: '#0B0F19',
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: 880,
            backgroundColor: '#161B26',
            borderRadius: 28,
            border: '1px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 40px 90px rgba(0, 0, 0, 0.75)',
            overflow: 'hidden',
            transform: `scale(${cardScale}) translateY(${cardTranslateY}px) rotate(${cardRotate}deg)`,
            fontFamily: "'Inter', sans-serif",
            color: '#F8FAFC',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '24px 30px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #38BDF8, #1E293B)',
                  border: '2px solid #0F172A',
                }}
              />
              <div>
                <div style={{ fontSize: 28, fontWeight: 700 }}>peaceout.visual</div>
                <div style={{ fontSize: 22, color: '#94A3B8' }}>PeaceOut (Speed Up)</div>
              </div>
            </div>
            <div style={{ fontSize: 32, color: '#94A3B8' }}>•••</div>
          </div>

          <div style={{ width: '100%', height: 760, overflow: 'hidden', position: 'relative' }}>
            {renderScene2()}
          </div>

          <div style={{ padding: '26px 32px 10px' }}>
            <div style={{ display: 'flex', gap: 26, fontSize: 40, marginBottom: 16 }}>
              <span style={{ color: '#EF4444' }}>♥</span>
              <span style={{ color: '#E2E8F0' }}>💬</span>
              <span style={{ color: '#E2E8F0' }}>➤</span>
            </div>

            <div style={{ fontSize: 25, fontWeight: 700, marginBottom: 14 }}>
              7,453 likes
            </div>

            <div style={{ fontSize: 28, lineHeight: 1.45, minHeight: 90 }}>
              <span style={{ fontWeight: 700, marginRight: 12 }}>peaceout.visual</span>
              <span style={{ color: '#E2E8F0' }}>{activeCaption.text} </span>
              <span style={{ color: '#38BDF8', fontWeight: 600 }}>#PeaceOut</span>
            </div>

            <div style={{ fontSize: 23, color: '#64748B', marginTop: 14, paddingBottom: 16 }}>
              View all 100 unsent messages
            </div>
          </div>
        </div>
      </AbsoluteFill>
    );
  };

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 40%, #162032 0%, #070A12 100%)',
        overflow: 'hidden',
      }}
    >
      <Audio src={staticFile('PeaceOut.mp3')} />

      {frame < scene1End && renderScene1()}
      {frame >= scene1End - 12 && frame < scene2End && renderScene2()}
      {frame >= scene2End - 15 && renderScene3()}

      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          boxShadow: 'inset 0 0 180px rgba(0, 0, 0, 0.85)',
        }}
      />
      <AudioWaveform />
    </AbsoluteFill>
  );
};
