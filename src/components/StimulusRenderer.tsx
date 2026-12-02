import React from 'react';
import type { GeometryVariant, StimulusSpec } from '../types/quiz';
import { MathText } from './MathText';

interface StimulusRendererProps {
  stimulus: StimulusSpec;
}

const GeometryDiagram: React.FC<{ variant: GeometryVariant }> = ({ variant }) => {
  switch (variant.shape) {
    case 'cube': {
      const L = variant.labels ?? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      // Oblique 3D projection: front face A(95,200) B(235,200) F(235,60) E(95,60)
      // depth offset (+60, -38): D(155,162) C(295,162) G(295,22) H(155,22)
      const pts = {
        A: [95, 202],
        B: [235, 202],
        C: [295, 162],
        D: [155, 162],
        E: [95, 62],
        F: [235, 62],
        G: [295, 22],
        H: [155, 22],
      };

      return (
        <svg
          viewBox="0 0 400 245"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label="Diagram kubus 3D"
        >
          <defs>
            <pattern id="diagHatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#0D9488" strokeWidth="1.5" strokeOpacity="0.45" />
            </pattern>
          </defs>

          {variant.shadedFace === 'diagonal-plane' && (
            <polygon
              points={`${pts.A[0]},${pts.A[1]} ${pts.C[0]},${pts.C[1]} ${pts.G[0]},${pts.G[1]} ${pts.E[0]},${pts.E[1]}`}
              fill="url(#diagHatch)"
              stroke="#0D9488"
              strokeWidth="2"
            />
          )}

          {variant.shadedFace === 'top' && (
            <polygon
              points={`${pts.E[0]},${pts.E[1]} ${pts.F[0]},${pts.F[1]} ${pts.G[0]},${pts.G[1]} ${pts.H[0]},${pts.H[1]}`}
              fill="#CCFBF1"
              fillOpacity="0.45"
              stroke="#0D9488"
              strokeDasharray="4 3"
              strokeWidth="1.5"
            />
          )}

          {/* Hidden back edges */}
          <line x1={pts.A[0]} y1={pts.A[1]} x2={pts.D[0]} y2={pts.D[1]} stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1={pts.D[0]} y1={pts.D[1]} x2={pts.C[0]} y2={pts.C[1]} stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1={pts.D[0]} y1={pts.D[1]} x2={pts.H[0]} y2={pts.H[1]} stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />

          {/* Visible edges */}
          <polygon
            points={`${pts.A[0]},${pts.A[1]} ${pts.B[0]},${pts.B[1]} ${pts.F[0]},${pts.F[1]} ${pts.E[0]},${pts.E[1]}`}
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.2"
          />
          <line x1={pts.B[0]} y1={pts.B[1]} x2={pts.C[0]} y2={pts.C[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={pts.C[0]} y1={pts.C[1]} x2={pts.G[0]} y2={pts.G[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={pts.F[0]} y1={pts.F[1]} x2={pts.G[0]} y2={pts.G[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={pts.G[0]} y1={pts.G[1]} x2={pts.H[0]} y2={pts.H[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={pts.H[0]} y1={pts.H[1]} x2={pts.E[0]} y2={pts.E[1]} stroke="#0F766E" strokeWidth="2.2" />

          {/* Vertex labels */}
          <text x={pts.A[0] - 16} y={pts.A[1] + 14} className="fill-slate-800 text-[13px] font-semibold">{L[0]}</text>
          <text x={pts.B[0] + 6} y={pts.B[1] + 16} className="fill-slate-800 text-[13px] font-semibold">{L[1]}</text>
          <text x={pts.C[0] + 8} y={pts.C[1] + 5} className="fill-slate-800 text-[13px] font-semibold">{L[2]}</text>
          <text x={pts.D[0] - 16} y={pts.D[1] - 4} className="fill-slate-500 text-[13px] font-semibold">{L[3]}</text>
          <text x={pts.E[0] - 16} y={pts.E[1] - 4} className="fill-slate-800 text-[13px] font-semibold">{L[4]}</text>
          <text x={pts.F[0] + 6} y={pts.F[1] - 4} className="fill-slate-800 text-[13px] font-semibold">{L[5]}</text>
          <text x={pts.G[0] + 8} y={pts.G[1] + 4} className="fill-slate-800 text-[13px] font-semibold">{L[6]}</text>
          <text x={pts.H[0] - 12} y={pts.H[1] - 6} className="fill-slate-800 text-[13px] font-semibold">{L[7]}</text>

          {variant.edgeLabel && (
            <text x="165" y="224" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">
              {variant.edgeLabel}
            </text>
          )}
          {variant.shadedFace === 'top' && (
            <text x="198" y="47" textAnchor="middle" className="fill-teal-800 text-[11px] font-semibold">
              Terbuka (tanpa tutup)
            </text>
          )}
        </svg>
      );
    }

    case 'cuboid': {
      const L = variant.labels ?? ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
      const pts = {
        A: [72, 200],
        B: [252, 200],
        C: [314, 158],
        D: [134, 158],
        E: [72, 82],
        F: [252, 82],
        G: [314, 40],
        H: [134, 40],
      };
      const isVert = variant.highlightEdges === 'vertical';

      return (
        <svg
          viewBox="0 0 420 245"
          className="w-full max-w-[420px] h-auto mx-auto"
          role="img"
          aria-label="Diagram balok 3D"
        >
          {/* Optional water level fill inside aquarium */}
          {variant.waterLevelLabel && (
            <g>
              <polygon
                points="72,200 252,200 314,158 314,72 252,114 72,114"
                fill="#14B8A6"
                fillOpacity="0.18"
              />
              <polygon
                points="72,114 252,114 314,72 134,72"
                fill="#2DD4BF"
                fillOpacity="0.28"
                stroke="#0D9488"
                strokeWidth="1.2"
                strokeDasharray="3 2"
              />
              <text x="162" y="160" textAnchor="middle" className="fill-teal-900 text-[12px] font-semibold">
                {variant.waterLevelLabel}
              </text>
            </g>
          )}

          {/* Hidden back edges */}
          <line x1={pts.A[0]} y1={pts.A[1]} x2={pts.D[0]} y2={pts.D[1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={pts.D[0]} y1={pts.D[1]} x2={pts.C[0]} y2={pts.C[1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line
            x1={pts.D[0]}
            y1={pts.D[1]}
            x2={pts.H[0]}
            y2={pts.H[1]}
            stroke={isVert ? '#115E59' : '#64748B'}
            strokeWidth={isVert ? '2.4' : '1.5'}
            strokeDasharray="5 4"
          />

          {/* Space diagonal A -> G */}
          {variant.showSpaceDiagonal && (
            <g>
              <line
                x1={pts.A[0]}
                y1={pts.A[1]}
                x2={pts.G[0]}
                y2={pts.G[1]}
                stroke="#D97706"
                strokeWidth="2.4"
              />
              <circle cx={pts.A[0]} cy={pts.A[1]} r="3.5" fill="#D97706" />
              <circle cx={pts.G[0]} cy={pts.G[1]} r="3.5" fill="#D97706" />
            </g>
          )}

          {/* Visible horizontal/front edges */}
          <line x1={pts.A[0]} y1={pts.A[1]} x2={pts.B[0]} y2={pts.B[1]} stroke="#0F766E" strokeWidth="2" />
          <line x1={pts.E[0]} y1={pts.E[1]} x2={pts.F[0]} y2={pts.F[1]} stroke="#0F766E" strokeWidth="2" />
          <line x1={pts.B[0]} y1={pts.B[1]} x2={pts.C[0]} y2={pts.C[1]} stroke="#0F766E" strokeWidth="2" />
          <line x1={pts.F[0]} y1={pts.F[1]} x2={pts.G[0]} y2={pts.G[1]} stroke="#0F766E" strokeWidth="2" />
          <line x1={pts.G[0]} y1={pts.G[1]} x2={pts.H[0]} y2={pts.H[1]} stroke="#0F766E" strokeWidth="2" />
          <line x1={pts.H[0]} y1={pts.H[1]} x2={pts.E[0]} y2={pts.E[1]} stroke="#0F766E" strokeWidth="2" />

          {/* Vertical edges */}
          <line x1={pts.A[0]} y1={pts.A[1]} x2={pts.E[0]} y2={pts.E[1]} stroke={isVert ? '#115E59' : '#0F766E'} strokeWidth={isVert ? '3.4' : '2'} />
          <line x1={pts.B[0]} y1={pts.B[1]} x2={pts.F[0]} y2={pts.F[1]} stroke={isVert ? '#115E59' : '#0F766E'} strokeWidth={isVert ? '3.4' : '2'} />
          <line x1={pts.C[0]} y1={pts.C[1]} x2={pts.G[0]} y2={pts.G[1]} stroke={isVert ? '#115E59' : '#0F766E'} strokeWidth={isVert ? '3.4' : '2'} />

          {/* Vertex labels */}
          <text x={pts.A[0] - 15} y={pts.A[1] + 14} className="fill-slate-800 text-[12px] font-semibold">{L[0]}</text>
          <text x={pts.B[0] + 5} y={pts.B[1] + 15} className="fill-slate-800 text-[12px] font-semibold">{L[1]}</text>
          <text x={pts.C[0] + 7} y={pts.C[1] + 5} className="fill-slate-800 text-[12px] font-semibold">{L[2]}</text>
          <text x={pts.D[0] - 15} y={pts.D[1] - 4} className="fill-slate-500 text-[12px] font-semibold">{L[3]}</text>
          <text x={pts.E[0] - 15} y={pts.E[1] - 3} className="fill-slate-800 text-[12px] font-semibold">{L[4]}</text>
          <text x={pts.F[0] + 5} y={pts.F[1] - 4} className="fill-slate-800 text-[12px] font-semibold">{L[5]}</text>
          <text x={pts.G[0] + 7} y={pts.G[1] + 4} className="fill-slate-800 text-[12px] font-semibold">{L[6]}</text>
          <text x={pts.H[0] - 12} y={pts.H[1] - 5} className="fill-slate-800 text-[12px] font-semibold">{L[7]}</text>

          {/* Dimensions */}
          <text x="162" y="222" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">{variant.dimP}</text>
          <text x="294" y="192" className="fill-teal-800 text-[13px] font-bold">{variant.dimL}</text>
          <text x="324" y="104" className="fill-teal-800 text-[13px] font-bold">{variant.dimT}</text>
        </svg>
      );
    }

    case 'triangle-prism': {
      // Standing right-triangular prism
      return (
        <svg
          viewBox="0 0 400 245"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label="Diagram prisma segitiga siku-siku"
        >
          {/* Shaded base */}
          {variant.shadedBase && (
            <polygon points="105,192 245,192 165,146" fill="#CCFBF1" fillOpacity="0.6" />
          )}
          {/* Hidden back edges */}
          <line x1="165" y1="146" x2="105" y2="192" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="165" y1="146" x2="245" y2="192" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <line x1="165" y1="146" x2="165" y2="34" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />

          {/* Right angle symbol at bottom-back corner (165,146) */}
          <polyline points="154,154 162,162 174,154" fill="none" stroke="#0F766E" strokeWidth="1.6" />

          {/* Visible prism edges */}
          <polygon points="105,80 245,80 165,34" fill="#F0FDFA" fillOpacity="0.55" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="105" y1="192" x2="245" y2="192" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="105" y1="192" x2="105" y2="80" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="245" y1="192" x2="245" y2="80" stroke="#0F766E" strokeWidth="2.2" />

          {/* Labels */}
          <text x="120" y="166" className="fill-teal-800 text-[12px] font-bold">{variant.baseA}</text>
          <text x="212" y="166" className="fill-teal-800 text-[12px] font-bold">{variant.baseB}</text>
          {variant.baseHyp && (
            <text x="175" y="214" textAnchor="middle" className="fill-teal-800 text-[12px] font-bold">{variant.baseHyp}</text>
          )}
          <text x="258" y="140" className="fill-teal-900 text-[13px] font-bold">{variant.heightLabel}</text>
        </svg>
      );
    }

    case 'hex-prism': {
      // Regular hexagonal prism
      const top = [
        [150, 32],
        [230, 32],
        [270, 56],
        [230, 80],
        [150, 80],
        [110, 56],
      ];
      const bot = top.map(([x, y]) => [x, y + 122]);
      return (
        <svg
          viewBox="0 0 380 235"
          className="w-full max-w-[380px] h-auto mx-auto"
          role="img"
          aria-label="Diagram prisma segi enam beraturan"
        >
          {/* Back vertical and bottom edges dashed */}
          <line x1={top[0][0]} y1={top[0][1]} x2={bot[0][0]} y2={bot[0][1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={top[1][0]} y1={top[1][1]} x2={bot[1][0]} y2={bot[1][1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={bot[5][0]} y1={bot[5][1]} x2={bot[0][0]} y2={bot[0][1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={bot[0][0]} y1={bot[0][1]} x2={bot[1][0]} y2={bot[1][1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={bot[1][0]} y1={bot[1][1]} x2={bot[2][0]} y2={bot[2][1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Shaded top & bottom */}
          <polygon points={top.map((p) => p.join(',')).join(' ')} fill="#CCFBF1" fillOpacity="0.65" stroke="#0F766E" strokeWidth="2.2" />
          <polyline
            points={`${bot[5].join(',')} ${bot[4].join(',')} ${bot[3].join(',')} ${bot[2].join(',')}`}
            fill="none"
            stroke="#0F766E"
            strokeWidth="2.2"
          />

          {/* Visible vertical edges */}
          {[2, 3, 4, 5].map((i) => (
            <line key={i} x1={top[i][0]} y1={top[i][1]} x2={bot[i][0]} y2={bot[i][1]} stroke="#0F766E" strokeWidth="2.2" />
          ))}

          {variant.baseSideLabel && (
            <text x="190" y="220" textAnchor="middle" className="fill-teal-800 text-[13px] font-bold">{variant.baseSideLabel}</text>
          )}
          {variant.heightLabel && (
            <text x="284" y="122" className="fill-teal-900 text-[13px] font-bold">{variant.heightLabel}</text>
          )}
        </svg>
      );
    }

    case 'square-pyramid': {
      // T.ABCD with P center of ABCD, Q midpoint of BC
      const T = [188, 30];
      const A = [90, 200];
      const B = [240, 200];
      const C = [302, 152];
      const D = [152, 152];
      const P = [196, 176]; // intersection of AC and BD
      const Q = [271, 176]; // midpoint of BC

      return (
        <svg
          viewBox="0 0 400 240"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label="Diagram limas segiempat T.ABCD"
        >
          {variant.shadedFace && (
            <polygon
              points={`${T[0]},${T[1]} ${B[0]},${B[1]} ${C[0]},${C[1]}`}
              fill="#CCFBF1"
              fillOpacity="0.55"
            />
          )}

          {/* Hidden back base edges & lateral edge TD */}
          <line x1={A[0]} y1={A[1]} x2={D[0]} y2={D[1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={D[0]} y1={D[1]} x2={C[0]} y2={C[1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={T[0]} y1={T[1]} x2={D[0]} y2={D[1]} stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />

          {/* Visible base & lateral edges */}
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={T[0]} y1={T[1]} x2={A[0]} y2={A[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={T[0]} y1={T[1]} x2={B[0]} y2={B[1]} stroke="#0F766E" strokeWidth="2.2" />
          <line x1={T[0]} y1={T[1]} x2={C[0]} y2={C[1]} stroke="#0F766E" strokeWidth="2.2" />

          {/* Inner right triangle TPQ */}
          {variant.showInnerTriangleTPQ && (
            <g>
              <line x1={T[0]} y1={T[1]} x2={P[0]} y2={P[1]} stroke="#0D9488" strokeWidth="2" strokeDasharray="4 3" />
              <line x1={P[0]} y1={P[1]} x2={Q[0]} y2={Q[1]} stroke="#0D9488" strokeWidth="2" strokeDasharray="4 3" />
              <line x1={T[0]} y1={T[1]} x2={Q[0]} y2={Q[1]} stroke="#D97706" strokeWidth="2" />
              {/* Right angle marker at P */}
              <polyline points={`${P[0]},${P[1] - 10} ${P[0] + 10},${P[1] - 10} ${P[0] + 10},${P[1]}`} fill="none" stroke="#0D9488" strokeWidth="1.5" />
              <circle cx={P[0]} cy={P[1]} r="2.8" fill="#0F766E" />
              <circle cx={Q[0]} cy={Q[1]} r="2.8" fill="#D97706" />
              <text x={P[0] - 14} y={P[1] + 13} className="fill-slate-800 text-[12px] font-bold">P</text>
              <text x={Q[0] + 7} y={Q[1] + 12} className="fill-amber-700 text-[12px] font-bold">Q</text>
            </g>
          )}

          {/* Labels */}
          <text x={T[0]} y={T[1] - 9} textAnchor="middle" className="svg-label fill-slate-900 text-[13px] font-bold">T</text>
          <text x={A[0] - 15} y={A[1] + 12} className="svg-label fill-slate-800 text-[12px] font-semibold">A</text>
          <text x={B[0] + 5} y={B[1] + 14} className="svg-label fill-slate-800 text-[12px] font-semibold">B</text>
          <text x={C[0] + 8} y={C[1] + 4} className="svg-label fill-slate-800 text-[12px] font-semibold">C</text>
          <text x={D[0] - 15} y={D[1] - 3} className="svg-label fill-slate-500 text-[12px] font-semibold">D</text>

          <text x="165" y="222" textAnchor="middle" className="svg-label fill-teal-800 text-[12px] font-bold">{variant.baseSideLabel}</text>
          {variant.heightTPLabel && (
            <text x="184" y="122" textAnchor="end" className="svg-label fill-teal-800 text-[11.5px] font-bold">{variant.heightTPLabel}</text>
          )}
          {variant.slantHeightTQLabel && (
            <text x="268" y="114" className="svg-label fill-amber-700 text-[11.5px] font-bold">{variant.slantHeightTQLabel}</text>
          )}
        </svg>
      );
    }

    case 'cylinder': {
      // Cylinder centered at x=190, top y=50, bottom y=195, rx=70, ry=20
      return (
        <svg
          viewBox="0 0 400 240"
          className="w-full max-w-[400px] h-auto mx-auto"
          role="img"
          aria-label="Diagram tabung 3D"
        >
          {/* Optional label band */}
          {variant.showLabelBand && (
            <path
              d="M 120 74 A 70 18 0 0 0 260 74 L 260 172 A 70 18 0 0 1 120 172 Z"
              fill="#CCFBF1"
              fillOpacity="0.85"
              stroke="#0D9488"
              strokeWidth="1.5"
            />
          )}

          {/* Bottom ellipse: back half dashed, front half solid */}
          <path d="M 120 192 A 70 20 0 0 1 260 192" fill="none" stroke="#64748B" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M 120 192 A 70 20 0 0 0 260 192" fill="none" stroke="#0F766E" strokeWidth="2.2" />

          {/* Vertical side walls */}
          <line x1="120" y1="52" x2="120" y2="192" stroke="#0F766E" strokeWidth="2.2" />
          <line x1="260" y1="52" x2="260" y2="192" stroke="#0F766E" strokeWidth="2.2" />

          {/* Top ellipse */}
          <ellipse
            cx="190"
            cy="52"
            rx="70"
            ry="20"
            fill={variant.openTop ? '#F8FAFC' : '#F0FDFA'}
            stroke="#0F766E"
            strokeWidth="2.2"
          />

          {/* Radius or Diameter line on top ellipse */}
          {variant.radiusLabel && (
            <g>
              <circle cx="190" cy="52" r="3" fill="#0F766E" />
              <line x1="190" y1="52" x2="260" y2="52" stroke="#D97706" strokeWidth="2" />
              <text x="225" y="45" textAnchor="middle" className="fill-amber-700 text-[12px] font-bold">{variant.radiusLabel}</text>
            </g>
          )}
          {variant.diameterLabel && (
            <g>
              <circle cx="190" cy="52" r="3" fill="#0F766E" />
              <line x1="120" y1="52" x2="260" y2="52" stroke="#D97706" strokeWidth="2" />
              <text x="190" y="44" textAnchor="middle" className="fill-amber-700 text-[12px] font-bold">{variant.diameterLabel}</text>
            </g>
          )}

          {/* Height line on right */}
          <line x1="282" y1="52" x2="282" y2="192" stroke="#0D9488" strokeWidth="1.4" strokeDasharray="3 3" />
          <line x1="276" y1="52" x2="288" y2="52" stroke="#0D9488" strokeWidth="1.4" />
          <line x1="276" y1="192" x2="288" y2="192" stroke="#0D9488" strokeWidth="1.4" />
          <text x="294" y="126" className="fill-teal-900 text-[13px] font-bold">{variant.heightLabel}</text>

          {variant.showLabelBand && (
            <text x="190" y="128" textAnchor="middle" className="fill-teal-900 text-[12px] font-semibold">
              Area Label (t = 12 - 2 cm)
            </text>
          )}
        </svg>
      );
    }

    case 'circle': {
      if (variant.mode === 'elements') {
        // Center O(190,120), R=85. A(105,120), B(275,120) horizontal diameter.
        // C at -45 deg from right => C = (190 + 85*cos(-50deg), 120 + 85*sin(-50deg)) = (245, 55)
        // Wait: AC chord from A(105,120) to C(230,45). Midpoint D = (167.5, 82.5).
        // Check perpendicularity: vector AC = (125, -75). Normal from O(190,120) to AC: D=(168, 83) approximately perpendicular!
        return (
          <svg viewBox="0 0 380 240" className="w-full max-w-[380px] h-auto mx-auto" role="img" aria-label="Diagram unsur-unsur lingkaran">
            {/* Shaded sector BOC */}
            <path d="M 190 120 L 275 120 A 85 85 0 0 0 230 45 Z" fill="#CCFBF1" fillOpacity="0.8" />
            <circle cx="190" cy="120" r="85" fill="none" stroke="#0F766E" strokeWidth="2.4" />
            {/* Diameter AB */}
            <line x1="105" y1="120" x2="275" y2="120" stroke="#0F766E" strokeWidth="2" />
            {/* Radius OC */}
            <line x1="190" y1="120" x2="230" y2="45" stroke="#0F766E" strokeWidth="2" />
            {/* Chord AC */}
            <line x1="105" y1="120" x2="230" y2="45" stroke="#0D9488" strokeWidth="2" />
            {/* Apotema OD perpendicular to AC */}
            <line x1="190" y1="120" x2="168" y2="83" stroke="#D97706" strokeWidth="2.2" />
            {/* Right angle at D */}
            <polyline points="161,87 165,94 172,90" fill="none" stroke="#D97706" strokeWidth="1.5" />

            <circle cx="190" cy="120" r="3.5" fill="#0F766E" />
            <text x="184" y="136" className="fill-slate-900 text-[12px] font-bold">O</text>
            <text x="89" y="124" className="fill-slate-900 text-[12px] font-bold">A</text>
            <text x="281" y="124" className="fill-slate-900 text-[12px] font-bold">B</text>
            <text x="234" y="40" className="fill-slate-900 text-[12px] font-bold">C</text>
            <text x="154" y="77" className="fill-amber-700 text-[12px] font-bold">D</text>
          </svg>
        );
      }

      if (variant.mode === 'shaded-sector') {
        // Circle center (190, 120), R=85. White sector 120 deg from -60 to +60 deg, shaded rest 240 deg.
        const r = 82;
        const cx = 190;
        const cy = 120;
        const x1 = cx + r * Math.cos((-60 * Math.PI) / 180);
        const y1 = cy + r * Math.sin((-60 * Math.PI) / 180);
        const x2 = cx + r * Math.cos((60 * Math.PI) / 180);
        const y2 = cy + r * Math.sin((60 * Math.PI) / 180);

        return (
          <svg viewBox="0 0 380 245" className="w-full max-w-[380px] h-auto mx-auto" role="img" aria-label="Diagram juring lingkaran diarsir">
            {/* Shaded 240 deg portion */}
            <path
              d={`M ${cx} ${cy} L ${x2} ${y2} A ${r} ${r} 0 1 1 ${x1} ${y1} Z`}
              fill="#14B8A6"
              fillOpacity="0.35"
              stroke="#0F766E"
              strokeWidth="2.2"
            />
            {/* Unshaded 120 deg portion */}
            <path
              d={`M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`}
              fill="#FFFFFF"
              stroke="#0F766E"
              strokeWidth="2.2"
            />
            {/* Angle arc */}
            <path
              d={`M ${cx + 22 * Math.cos((-60 * Math.PI) / 180)} ${cy + 22 * Math.sin((-60 * Math.PI) / 180)} A 22 22 0 0 1 ${cx + 22 * Math.cos((60 * Math.PI) / 180)} ${cy + 22 * Math.sin((60 * Math.PI) / 180)}`}
              fill="none"
              stroke="#D97706"
              strokeWidth="2"
            />
            <text x={cx + 32} y={cy + 4} className="fill-amber-700 text-[12px] font-bold">120°</text>
            <circle cx={cx} cy={cy} r="3.2" fill="#0F766E" />
            <text x={cx - 14} y={cy + 4} className="fill-slate-900 text-[12px] font-bold">O</text>
            {variant.diameterLabel && (
              <text x={cx} y="226" textAnchor="middle" className="fill-teal-900 text-[13px] font-bold">
                {variant.diameterLabel}
              </text>
            )}
          </svg>
        );
      }

      if (variant.mode === 'square-minus-circle') {
        return (
          <svg viewBox="0 0 360 235" className="w-full max-w-[360px] h-auto mx-auto" role="img" aria-label="Diagram persegi dengan lingkaran di dalamnya">
            <rect x="100" y="25" width="160" height="160" fill="#14B8A6" fillOpacity="0.35" stroke="#0F766E" strokeWidth="2.4" />
            <circle cx="180" cy="105" r="80" fill="#FFFFFF" stroke="#0F766E" strokeWidth="2.2" />
            <line x1="100" y1="105" x2="260" y2="105" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
            <text x="180" y="208" textAnchor="middle" className="fill-teal-900 text-[13px] font-bold">
              {variant.sideLabel ?? '28 cm'}
            </text>
            <text x="275" y="109" className="fill-teal-900 text-[13px] font-bold">
              {variant.sideLabel ?? '28 cm'}
            </text>
          </svg>
        );
      }

      // semicircle-garden
      return (
        <svg viewBox="0 0 380 210" className="w-full max-w-[380px] h-auto mx-auto" role="img" aria-label="Diagram taman setengah lingkaran">
          <path
            d="M 80 155 A 110 110 0 0 1 300 155 Z"
            fill="#CCFBF1"
            fillOpacity="0.65"
            stroke="#0F766E"
            strokeWidth="3"
          />
          {/* Diameter label */}
          <line x1="80" y1="175" x2="300" y2="175" stroke="#0D9488" strokeWidth="1.4" strokeDasharray="3 3" />
          <text x="190" y="196" textAnchor="middle" className="fill-teal-900 text-[13px] font-bold">
            d = {variant.diameterLabel ?? '28 m'}
          </text>
          <text x="190" y="116" textAnchor="middle" className="fill-teal-800 text-[12px] font-semibold">
            Taman Setengah Lingkaran
          </text>
        </svg>
      );
    }

    case 'sphere': {
      if (variant.isHemisphere) {
        return (
          <svg viewBox="0 0 380 225" className="w-full max-w-[380px] h-auto mx-auto" role="img" aria-label="Diagram kubah setengah bola">
            <defs>
              <radialGradient id="domeGrad" cx="38%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#CCFBF1" />
                <stop offset="55%" stopColor="#2DD4BF" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#0F766E" stopOpacity="0.55" />
              </radialGradient>
            </defs>
            <path d="M 90 165 A 100 100 0 0 1 290 165 Z" fill="url(#domeGrad)" stroke="#0F766E" strokeWidth="2.4" />
            <path d="M 90 165 A 100 24 0 0 1 290 165" fill="none" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 4" />
            <path d="M 90 165 A 100 24 0 0 0 290 165" fill="none" stroke="#0F766E" strokeWidth="2" />
            <circle cx="190" cy="165" r="3.2" fill="#0F766E" />
            <line x1="190" y1="165" x2="290" y2="165" stroke="#D97706" strokeWidth="2.2" />
            <text x="240" y="156" textAnchor="middle" className="fill-amber-700 text-[13px] font-bold">
              r = {variant.radiusLabel ?? '7 m'}
            </text>
          </svg>
        );
      }

      return (
        <svg viewBox="0 0 380 235" className="w-full max-w-[380px] h-auto mx-auto" role="img" aria-label="Diagram bola 3D">
          <defs>
            <radialGradient id="sphereGrad" cx="36%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#F0FDFA" />
              <stop offset="52%" stopColor="#5EEAD4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.48" />
            </radialGradient>
          </defs>
          <circle cx="190" cy="116" r="88" fill="url(#sphereGrad)" stroke="#0F766E" strokeWidth="2.4" />
          {/* Equatorial ellipse */}
          <path d="M 102 116 A 88 26 0 0 1 278 116" fill="none" stroke="#475569" strokeWidth="1.5" strokeDasharray="5 4" />
          <path d="M 102 116 A 88 26 0 0 0 278 116" fill="none" stroke="#0F766E" strokeWidth="1.8" />
          <circle cx="190" cy="116" r="3.5" fill="#0F766E" />
          <text x="182" y="108" className="fill-slate-900 text-[12px] font-bold">O</text>

          {variant.radiusLabel && (
            <g>
              <line x1="190" y1="116" x2="278" y2="116" stroke="#D97706" strokeWidth="2.2" />
              <text x="234" y="108" textAnchor="middle" className="fill-amber-700 text-[13px] font-bold">
                {variant.radiusLabel}
              </text>
            </g>
          )}
          {variant.diameterLabel && (
            <g>
              <line x1="102" y1="116" x2="278" y2="116" stroke="#D97706" strokeWidth="2.2" />
              <text x="235" y="108" textAnchor="middle" className="fill-amber-700 text-[13px] font-bold">
                {variant.diameterLabel}
              </text>
            </g>
          )}
        </svg>
      );
    }
  }
};

export const StimulusRenderer: React.FC<StimulusRendererProps> = ({ stimulus }) => {
  if (stimulus.type === 'geometry') {
    return (
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="text-xs font-semibold text-teal-800 tracking-wide mb-2 text-center">
          {stimulus.title}
        </div>
        <GeometryDiagram variant={stimulus.variant} />
        {stimulus.variant.caption && (
          <p className="mt-2 text-xs text-slate-600 text-center leading-relaxed">
            <MathText text={stimulus.variant.caption} />
          </p>
        )}
      </div>
    );
  }

  if (stimulus.type === 'receipt') {
    return (
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="text-xs font-semibold text-teal-800 tracking-wide mb-3">
          {stimulus.title}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {stimulus.receipts.map((rec, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-lg p-3.5 shadow-xs font-mono text-xs text-slate-800"
            >
              <div className="border-b border-dashed border-slate-300 pb-2 mb-2.5 flex items-center justify-between gap-2">
                <span className="font-bold text-slate-900 font-sans text-sm">{rec.heading}</span>
                {rec.meta && <span className="text-[11px] text-slate-500 font-sans">{rec.meta}</span>}
              </div>
              <div className="space-y-1.5">
                {rec.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between gap-2 tabular-nums">
                    <span className="text-slate-700">{item.name}</span>
                    <span className="font-semibold text-slate-900">{item.qty}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-dashed border-slate-300 mt-2.5 pt-2 flex items-center justify-between gap-2 font-bold text-teal-800 tabular-nums">
                <span>TOTAL BAYAR</span>
                <span>{rec.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stimulus.type === 'table') {
    return (
      <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5">
        <div className="text-xs font-semibold text-teal-800 tracking-wide mb-3">
          {stimulus.title}
        </div>
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-lg">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-teal-800 text-white">
                {stimulus.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {stimulus.rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-slate-50/60' : 'bg-white'}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2.5 text-slate-700 tabular-nums">
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {stimulus.footnote && (
          <p className="mt-2.5 text-xs text-slate-600">
            <MathText text={stimulus.footnote} />
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="bg-slate-50/80 border border-slate-200 rounded-xl p-4 sm:p-5">
      <div className="text-xs font-semibold text-teal-800 tracking-wide mb-3">
        {stimulus.title}
      </div>
      <div className={`grid grid-cols-1 ${stimulus.cards.length > 1 ? 'sm:grid-cols-2' : ''} gap-3`}>
        {stimulus.cards.map((card, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-lg p-3.5">
            <h4 className="text-sm font-semibold text-slate-900 mb-2 border-b border-slate-100 pb-1.5">
              <MathText text={card.heading} />
            </h4>
            <dl className="space-y-1.5 text-xs sm:text-sm">
              {card.rows.map((row, rIdx) => (
                <div key={rIdx} className="flex items-baseline justify-between gap-3">
                  <dt className="text-slate-600">
                    <MathText text={row.label} />
                  </dt>
                  <dd className="font-semibold text-slate-900 text-right tabular-nums">
                    <MathText text={row.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </div>
  );
};
