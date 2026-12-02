import { useEffect, useMemo, useState } from 'react';
import { QUESTIONS } from './data/questions';
import type { QuizState, StudentProfile } from './types/quiz';
import { calculateProgressStats, evaluateQuizResults } from './utils/scoring';
import { buildExplanationNarration, buildQuestionNarration } from './utils/speechFormatter';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { LoginScreen } from './components/LoginScreen';
import { TopControlPanel } from './components/TopControlPanel';
import { TopConfirmModal } from './components/TopConfirmModal';
import { QuestionWorkspace } from './components/QuestionWorkspace';
import { ResultsSummary } from './components/ResultsSummary';

const STORAGE_KEY = 'smp37_sas_mtk_ix_progress_v1';

const DEFAULT_STATE: QuizState = {
  profile: null,
  answers: {},
  currentQuestionId: 1,
  submitted: false,
  submittedAt: null,
};

function loadInitialState(): QuizState {
  if (typeof window === 'undefined') return DEFAULT_STATE;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<QuizState>;
      if (parsed && typeof parsed === 'object') {
        const currentId =
          typeof parsed.currentQuestionId === 'number' &&
          parsed.currentQuestionId >= 1 &&
          parsed.currentQuestionId <= QUESTIONS.length
            ? parsed.currentQuestionId
            : 1;
        return {
          profile: parsed.profile ?? null,
          answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
          currentQuestionId: currentId,
          submitted: Boolean(parsed.submitted),
          submittedAt: parsed.submittedAt ?? null,
        };
      }
    }
  } catch {
    // Ignore corrupted storage and start clean
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return {
      ...DEFAULT_STATE,
      profile: { name: 'Peserta Latihan', className: 'IX-A' },
    };
  }

  return DEFAULT_STATE;
}

export default function App() {
  const [state, setState] = useState<QuizState>(loadInitialState);
  const [viewMode, setViewMode] = useState<'quiz' | 'results'>(() =>
    loadInitialState().submitted ? 'results' : 'quiz',
  );
  const [openExplanations, setOpenExplanations] = useState<Record<number, boolean>>({});
  const [confirmModal, setConfirmModal] = useState<'submit' | 'reset' | null>(null);

  const narrator = useSpeechNarrator();

  // Persist every progress update to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }, [state]);

  const currentQuestion = useMemo(
    () => QUESTIONS.find((q) => q.id === state.currentQuestionId) ?? QUESTIONS[0],
    [state.currentQuestionId],
  );

  const progressStats = useMemo(
    () => calculateProgressStats(QUESTIONS, state.answers),
    [state.answers],
  );

  const scoreReport = useMemo(
    () => evaluateQuizResults(QUESTIONS, state.answers),
    [state.answers],
  );

  const handleLogin = (profile: StudentProfile) => {
    narrator.stop();
    setState((prev) => ({
      ...prev,
      profile,
    }));
  };

  const handleSelectQuestion = (id: number) => {
    narrator.stop();
    setState((prev) => ({
      ...prev,
      currentQuestionId: id,
    }));
    setViewMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrev = () => {
    if (viewMode === 'results') {
      setViewMode('quiz');
      return;
    }
    const idx = QUESTIONS.findIndex((q) => q.id === state.currentQuestionId);
    if (idx > 0) {
      handleSelectQuestion(QUESTIONS[idx - 1].id);
    }
  };

  const handleNext = () => {
    if (viewMode === 'results') {
      setViewMode('quiz');
      return;
    }
    const idx = QUESTIONS.findIndex((q) => q.id === state.currentQuestionId);
    if (idx < QUESTIONS.length - 1) {
      handleSelectQuestion(QUESTIONS[idx + 1].id);
    }
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (state.submitted) return;
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: optionIndex,
      },
    }));
  };

  const handleToggleExplanation = (questionId: number) => {
    if (!state.submitted) return;
    narrator.stop();
    setOpenExplanations((prev) => ({
      ...prev,
      [questionId]: !prev[questionId],
    }));
  };

  const handleConfirmAction = () => {
    if (confirmModal === 'submit') {
      narrator.stop();
      setState((prev) => ({
        ...prev,
        submitted: true,
        submittedAt: new Date().toISOString(),
      }));
      setViewMode('results');
      setConfirmModal(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (confirmModal === 'reset') {
      narrator.stop();
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      setState(DEFAULT_STATE);
      setOpenExplanations({});
      setViewMode('quiz');
      setConfirmModal(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReviewQuestionFromResults = (questionId: number) => {
    narrator.stop();
    setState((prev) => ({
      ...prev,
      currentQuestionId: questionId,
    }));
    setOpenExplanations((prev) => ({
      ...prev,
      [questionId]: true,
    }));
    setViewMode('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!state.profile) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <TopControlPanel
        profile={state.profile}
        questions={QUESTIONS}
        answers={state.answers}
        currentQuestionId={state.currentQuestionId}
        submitted={state.submitted}
        viewMode={viewMode}
        onSelectQuestion={handleSelectQuestion}
        onPrev={handlePrev}
        onNext={handleNext}
        onRequestSubmit={() => setConfirmModal('submit')}
        onRequestReset={() => setConfirmModal('reset')}
        onToggleViewMode={(mode) => {
          narrator.stop();
          setViewMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {viewMode === 'results' && state.submitted ? (
        <ResultsSummary
          profile={state.profile}
          report={scoreReport}
          questions={QUESTIONS}
          answers={state.answers}
          onReviewQuestion={handleReviewQuestionFromResults}
        />
      ) : (
        <QuestionWorkspace
          question={currentQuestion}
          selectedOption={state.answers[currentQuestion.id]}
          submitted={state.submitted}
          isExplanationOpen={Boolean(openExplanations[currentQuestion.id])}
          onSelectOption={handleSelectOption}
          onToggleExplanation={handleToggleExplanation}
          narrator={{
            supported: narrator.supported,
            status: narrator.status,
            activeTarget: narrator.activeTarget,
            rate: narrator.rate,
            setRate: narrator.setRate,
            playQuestion: () =>
              narrator.speak(buildQuestionNarration(currentQuestion), 'question'),
            playExplanation: () =>
              narrator.speak(buildExplanationNarration(currentQuestion), 'explanation'),
            pause: narrator.pause,
            resume: narrator.resume,
            stop: narrator.stop,
          }}
        />
      )}

      <TopConfirmModal
        open={confirmModal !== null}
        variant={confirmModal ?? 'submit'}
        unansweredCount={progressStats.unanswered}
        onCancel={() => setConfirmModal(null)}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
