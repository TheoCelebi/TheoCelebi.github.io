import { useCallback, useEffect, useRef } from 'react';

// Volume général du bruitage, volontairement discret.
const VOLUME = 0.35;

function noiseBuffer(context, seconds) {
  const length = Math.floor(context.sampleRate * seconds);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Renvoie une fonction qui joue un « clac » court, synthétisé avec la Web Audio API :
 * une rafale de bruit blanc filtrée (le claquement) et une sinusoïde qui chute vite
 * vers le grave (le choc). Le contexte audio n'est créé qu'au premier appel, donc
 * après un geste de l'utilisateur. Sans Web Audio, la fonction ne fait rien.
 */
export function useClack() {
  const contextRef = useRef(null);
  const bufferRef = useRef(null);

  useEffect(
    () => () => {
      contextRef.current?.close?.().catch(() => {});
      contextRef.current = null;
    },
    [],
  );

  return useCallback(() => {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        return;
      }
      if (!contextRef.current) {
        contextRef.current = new AudioContextClass();
        bufferRef.current = noiseBuffer(contextRef.current, 0.12);
      }
      const context = contextRef.current;
      if (context.state === 'suspended') {
        context.resume().catch(() => {});
      }

      const now = context.currentTime;
      // Légère variation à chaque clic pour éviter un son mécanique.
      const pitch = 0.85 + Math.random() * 0.3;

      const master = context.createGain();
      master.gain.value = VOLUME;
      master.connect(context.destination);

      // Claquement : deux rafales de bruit très brèves, « cl » puis « ac ».
      [0, 0.018].forEach((delay, index) => {
        const source = context.createBufferSource();
        source.buffer = bufferRef.current;
        source.playbackRate.value = pitch;

        const filter = context.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = (index === 0 ? 3200 : 1800) * pitch;
        filter.Q.value = 0.8;

        const envelope = context.createGain();
        const start = now + delay;
        const peak = index === 0 ? 0.7 : 1;
        envelope.gain.setValueAtTime(0.0001, start);
        envelope.gain.exponentialRampToValueAtTime(peak, start + 0.002);
        envelope.gain.exponentialRampToValueAtTime(0.0001, start + (index === 0 ? 0.03 : 0.07));

        source.connect(filter).connect(envelope).connect(master);
        source.start(start);
        source.stop(start + 0.1);
      });

      // Choc grave : la hauteur chute de 170 Hz à 45 Hz.
      const thump = context.createOscillator();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(170 * pitch, now);
      thump.frequency.exponentialRampToValueAtTime(45, now + 0.12);

      const thumpGain = context.createGain();
      thumpGain.gain.setValueAtTime(0.0001, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.9, now + 0.004);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

      thump.connect(thumpGain).connect(master);
      thump.start(now);
      thump.stop(now + 0.18);
      thump.onended = () => master.disconnect();
    } catch {
      // Audio indisponible ou bloqué : l'effet visuel suffit.
    }
  }, []);
}
