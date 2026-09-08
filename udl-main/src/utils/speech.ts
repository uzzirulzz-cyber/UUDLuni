// Web Speech API utility for authentic text-to-speech and microphone speech recognition

export function speakText(text: string, languageCode: string): Promise<void> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      console.warn('Speech synthesis not supported in this browser.');
      resolve();
      return;
    }

    window.speechSynthesis.cancel(); // Cancel any ongoing speech

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Map language code to BCP 47 language tags
    const langMap: Record<string, string> = {
      en: 'en-US',
      ur: 'ur-PK',
      fr: 'fr-FR',
      zh: 'zh-CN',
      es: 'es-ES',
      de: 'de-DE',
      ar: 'ar-SA',
      ja: 'ja-JP',
    };

    const targetLang = langMap[languageCode.toLowerCase()] || 'en-US';
    utterance.lang = targetLang;
    utterance.rate = 0.95; // Slightly measured rate for clear language learning pedagogy

    // Attempt to match an installed voice for the target language
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.slice(0, 2)));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onend = () => resolve();
    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      resolve();
    };

    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function getSpeechRecognitionConstructor(): any {
  if (typeof window === 'undefined') return null;
  return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition || null;
}
