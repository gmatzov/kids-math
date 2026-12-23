export function playCheer() {
  const Context = window.AudioContext;
  const audio = new Context();
  const now = audio.currentTime;
  const notes = [523, 659];
  notes.forEach((frequency, index) => {
    const tone = audio.createOscillator();
    const level = audio.createGain();
    tone.type = 'sine';
    tone.frequency.value = frequency;
    const start = now + index * 0.12;
    level.gain.setValueAtTime(0.0001, start);
    level.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
    level.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
    tone.connect(level).connect(audio.destination);
    tone.start(start);
    tone.stop(start + 0.2);
  });
  window.setTimeout(() => void audio.close(), 700);
}
