import { useCallback, useEffect, useRef, useState } from 'react';
import { selectBestIndonesianMaleVoice } from '../utils/speechFormatter';

export type NarratorTarget = 'question' | 'explanation' | null;
export type NarratorStatus = 'idle' | 'speaking' | 'paused';

export function useSpeechNarrator() {
  const [supported, setSupported] = useState<boolean>(false);
  const [status, setStatus] = useState<NarratorStatus>('idle');
  const [activeTarget, setActiveTarget] = useState<NarratorTarget>(null);
  const [rate, setRate] = useState<number>(0.95);
  const [voiceLabel, setVoiceLabel] = useState<string>('Suara Indonesia');
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    const hasSpeech =
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined';

    setSupported(hasSpeech);
    if (!hasSpeech) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      voicesRef.current = voices;
      const chosen = selectBestIndonesianMaleVoice(voices);
      if (chosen) {
        setVoiceLabel(chosen.name);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    utteranceRef.current = null;
    setStatus('idle');
    setActiveTarget(null);
  }, []);

  const speak = useCallback(
    (text: string, target: Exclude<NarratorTarget, null>) => {
      if (!supported) return;
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      const chosenVoice = selectBestIndonesianMaleVoice(voicesRef.current);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || 'id-ID';
      } else {
        utterance.lang = 'id-ID';
      }

      // Slightly lower pitch for warm adult male educator character (MR JO)
      utterance.pitch = 0.92;
      utterance.rate = rate;

      utterance.onstart = () => {
        setStatus('speaking');
        setActiveTarget(target);
      };
      utterance.onpause = () => {
        setStatus('paused');
      };
      utterance.onresume = () => {
        setStatus('speaking');
      };
      utterance.onend = () => {
        setStatus('idle');
        setActiveTarget(null);
        utteranceRef.current = null;
      };
      utterance.onerror = () => {
        setStatus('idle');
        setActiveTarget(null);
        utteranceRef.current = null;
      };

      utteranceRef.current = utterance;
      setActiveTarget(target);
      setStatus('speaking');
      window.speechSynthesis.speak(utterance);
    },
    [supported, rate],
  );

  const pause = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, [supported]);

  const resume = useCallback(() => {
    if (!supported) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  }, [supported]);

  return {
    supported,
    status,
    activeTarget,
    rate,
    setRate,
    voiceLabel,
    speak,
    pause,
    resume,
    stop,
  };
}
