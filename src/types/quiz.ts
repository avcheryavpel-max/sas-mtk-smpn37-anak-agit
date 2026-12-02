export type TopicGroupId = 'A' | 'B' | 'C' | 'D';

export interface TopicGroupMeta {
  id: TopicGroupId;
  code: string;
  title: string;
  shortTitle: string;
  questionCount: number;
}

export type GeometryVariant =
  | {
      shape: 'cube';
      labels?: [string, string, string, string, string, string, string, string];
      edgeLabel?: string;
      highlightEdges?: 'vertical' | 'horizontal' | 'front' | 'none';
      showFaceDiagonal?: [string, string];
      showSpaceDiagonal?: [string, string];
      shadedFace?: 'bottom' | 'top' | 'front' | 'right' | 'diagonal-plane';
      caption?: string;
    }
  | {
      shape: 'cuboid';
      labels?: [string, string, string, string, string, string, string, string];
      dimP: string;
      dimL: string;
      dimT: string;
      openTop?: boolean;
      waterLevelLabel?: string;
      showSpaceDiagonal?: [string, string];
      showFaceDiagonal?: [string, string];
      shadedFace?: 'bottom' | 'front' | 'right' | 'none';
      highlightEdges?: 'vertical' | 'horizontal' | 'none';
      caption?: string;
    }
  | {
      shape: 'triangle-prism';
      baseA: string;
      baseB: string;
      baseHyp?: string;
      heightLabel: string;
      rightAngleBase?: boolean;
      shadedBase?: boolean;
      caption?: string;
    }
  | {
      shape: 'hex-prism';
      baseSideLabel?: string;
      heightLabel?: string;
      highlightTopBottom?: boolean;
      caption?: string;
    }
  | {
      shape: 'square-pyramid';
      baseSideLabel: string;
      heightTPLabel?: string;
      pqLabel?: string;
      slantHeightTQLabel?: string;
      lateralEdgeLabel?: string;
      showInnerTriangleTPQ?: boolean;
      shadedFace?: boolean;
      caption?: string;
    }
  | {
      shape: 'cylinder';
      radiusLabel?: string;
      diameterLabel?: string;
      heightLabel: string;
      showLabelBand?: boolean;
      openTop?: boolean;
      waterFillRatio?: number;
      caption?: string;
    }
  | {
      shape: 'circle';
      mode: 'elements' | 'shaded-sector' | 'circular-path' | 'square-minus-circle' | 'semicircle-garden';
      radiusLabel?: string;
      diameterLabel?: string;
      angleDeg?: number;
      outerRadiusLabel?: string;
      sideLabel?: string;
      caption?: string;
    }
  | {
      shape: 'sphere';
      radiusLabel?: string;
      diameterLabel?: string;
      isHemisphere?: boolean;
      showCenterAndEquatorial?: boolean;
      caption?: string;
    };

export type StimulusSpec =
  | {
      type: 'geometry';
      title: string;
      variant: GeometryVariant;
    }
  | {
      type: 'receipt';
      title: string;
      subtitle?: string;
      receipts: Array<{
        heading: string;
        meta?: string;
        items: Array<{ name: string; qty: string; note?: string }>;
        total: string;
      }>;
    }
  | {
      type: 'table';
      title: string;
      subtitle?: string;
      headers: string[];
      rows: string[][];
      footnote?: string;
    }
  | {
      type: 'case-card';
      title: string;
      cards: Array<{
        heading: string;
        rows: Array<{ label: string; value: string }>;
      }>;
      footnote?: string;
    };

export interface ExplanationSpec {
  A_konsepDasar: string;
  B_diketahui: string[];
  C_ditanyakan: string;
  D_rumus: string[];
  E_penyelesaian: string[];
  F_hasilAkhir: string;
  G_highlight: {
    rumusUtama: string;
    keteranganSimbol: string[];
    kondisiPenggunaan: string;
    kesalahanUmum: string;
  };
}

export interface Question {
  id: number;
  group: TopicGroupId;
  subtopic: string;
  hotsType: string;
  contextIntro: string;
  questionText: string;
  stimulus: StimulusSpec;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: ExplanationSpec;
}

export interface StudentProfile {
  name: string;
  className: string;
}

export interface QuizState {
  profile: StudentProfile | null;
  answers: Record<number, number>;
  currentQuestionId: number;
  submitted: boolean;
  submittedAt: string | null;
}

export interface GroupBreakdown {
  group: TopicGroupMeta;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracyPercent: number;
  status: 'Dikuasai' | 'Cukup Baik' | 'Perlu Penguatan';
}

export interface ScoreReport {
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  finalScore: number;
  accuracyPercent: number;
  masteryLevel: string;
  masterySummary: string;
  groups: GroupBreakdown[];
}
