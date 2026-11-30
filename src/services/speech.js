export function chooseLanguageVoice(voices, locale) {
  const target = locale.toLowerCase();
  const base = target.split('-')[0];
  return voices.find(voice => voice.lang?.toLowerCase() === target)
    || voices.find(voice => voice.lang?.toLowerCase() === base)
    || voices.find(voice => voice.lang?.toLowerCase().startsWith(`${base}-`))
    || null;
}

export function speakWithMatchingVoice({ synthesis, Utterance, voices, locale, message, onError }) {
  const voice = chooseLanguageVoice(voices, locale);
  if (!voice) return { ok: false, reason: 'matching-voice-unavailable' };
  try {
    synthesis.cancel();
    const utterance = new Utterance(message);
    utterance.lang = locale;
    utterance.voice = voice;
    if (onError) utterance.onerror = onError;
    synthesis.speak(utterance);
    return { ok: true, voice, utterance };
  } catch {
    return { ok: false, reason: 'playback-failed' };
  }
}
