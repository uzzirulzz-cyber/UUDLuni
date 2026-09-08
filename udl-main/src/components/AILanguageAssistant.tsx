import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Mic, 
  MicOff, 
  Volume2, 
  X, 
  Maximize2, 
  Minimize2, 
  Languages, 
  CheckCircle2, 
  Bot, 
  User, 
  RefreshCw 
} from 'lucide-react';
import { ChatMessage, Language } from '../types';
import { LANGUAGES } from '../data/universityData';

interface AILanguageAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  initialLanguage?: Language;
}

export const AILanguageAssistant: React.FC<AILanguageAssistantProps> = ({
  isOpen,
  onClose,
  initialLanguage = LANGUAGES[0],
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>(initialLanguage);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: `Hello! I am **Athena**, your AI Language Professor at the University of Diverse Languages. 

I can assist you with:
- Interactive immersive conversation
- Precise grammar & syntax diagnostics
- Vocabulary & contextual idioms
- Pronunciation coaching & translation

Which language are we practicing today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      targetLanguage: initialLanguage.name,
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const quickChips = [
    { label: 'Practice Conversation', prompt: `Can we have a natural conversation in ${selectedLanguage.name}? Please start by asking me a greeting question.` },
    { label: 'Explain Grammar', prompt: `Could you explain a key grammatical rule or sentence pattern in ${selectedLanguage.name} with examples?` },
    { label: 'Build Vocabulary', prompt: `Give me 5 essential high-frequency academic or business words in ${selectedLanguage.name} with sample sentences.` },
    { label: 'Translate Text', prompt: `How do I translate "Knowledge illuminates the entire world" into ${selectedLanguage.name} with grammatical breakdown?` },
    { label: 'Listening Test', prompt: `Provide a short listening comprehension passage in ${selectedLanguage.name} and ask me one comprehension question.` }
  ];

  const handleSendMessage = async (textToSend?: string) => {
    const message = textToSend || inputMessage;
    if (!message.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      targetLanguage: selectedLanguage.name,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          targetLanguage: selectedLanguage.name,
          mode: 'conversation',
        }),
      });

      const data = await response.json();
      const assistantReply: ChatMessage = {
        id: `reply-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'I am ready to assist your language studies at UDL.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        targetLanguage: selectedLanguage.name,
        source: data.source,
      };

      setMessages((prev) => [...prev, assistantReply]);
    } catch (err) {
      const fallbackReply: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: `**Athena**: Excellent attempt in ${selectedLanguage.name}! 
Remember to pay attention to syllable stress, intonation, and courteous register. Would you like to practice another sentence?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        targetLanguage: selectedLanguage.name,
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeak = (text: string) => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        // Strip markdown asterisks for clean pronunciation
        const cleanText = text.replace(/[*#_]/g, '');
        const utterance = new SpeechSynthesisUtterance(cleanText);
        const langMap: Record<string, string> = {
          English: 'en-US',
          Urdu: 'ur-PK',
          Chinese: 'zh-CN',
          French: 'fr-FR',
          Spanish: 'es-ES',
          German: 'de-DE',
          Arabic: 'ar-SA',
        };
        utterance.lang = langMap[selectedLanguage.name] || 'en-US';
        utterance.rate = 0.95;
        window.speechSynthesis.speak(utterance);
      }
    } catch {
      // Speech gracefully skipped
    }
  };

  const toggleMic = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Speech recognition is not natively supported in this browser. You can type your response!');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
    } else {
      setIsRecording(true);
      try {
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.lang = selectedLanguage.code === 'ur' ? 'ur-PK' : selectedLanguage.code === 'zh' ? 'zh-CN' : 'en-US';
        recognition.start();

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputMessage(transcript);
          setIsRecording(false);
        };

        recognition.onerror = () => {
          setIsRecording(false);
        };
      } catch {
        setIsRecording(false);
      }
    }
  };

  return (
    <div
      className={`fixed z-50 flex flex-col rounded-3xl border border-cyan-500/40 bg-[#070F22]/95 shadow-[0_0_50px_rgba(6,182,212,0.25)] backdrop-blur-2xl transition-all duration-300 ${
        isExpanded
          ? 'inset-4 sm:inset-10'
          : 'bottom-4 right-4 w-[92vw] sm:w-[420px] h-[580px] max-h-[85vh]'
      }`}
    >
      {/* Assistant Header */}
      <div className="flex items-center justify-between border-b border-slate-800 bg-[#060C1B] px-4 py-3 rounded-t-3xl">
        <div className="flex items-center space-x-2.5">
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center">
            <img 
              src="/logo.png" 
              alt="UDL AI Professor" 
              referrerPolicy="no-referrer"
              className="h-8 w-8 object-contain filter drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]"
            />
            <span className="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-[#060C1B]"></span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <h3 className="text-xs font-bold text-white">AI Language Assistant</h3>
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.2 text-[9px] font-semibold text-emerald-300">
                Online
              </span>
            </div>
            <p className="text-[10px] text-slate-400">Athena · UDL AI Professor</p>
          </div>
        </div>

        {/* Target Language Selector & Window Controls */}
        <div className="flex items-center space-x-1.5">
          <select
            value={selectedLanguage.code}
            onChange={(e) => {
              const found = LANGUAGES.find((l) => l.code === e.target.value);
              if (found) setSelectedLanguage(found);
            }}
            className="rounded-lg border border-slate-700 bg-[#09132A] px-2 py-1 text-[11px] text-amber-300 focus:outline-none"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.flag} {l.name}
              </option>
            ))}
          </select>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            title={isExpanded ? 'Restore' : 'Expand'}
          >
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>

          <button
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
            title="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex items-center space-x-1.5 overflow-x-auto border-b border-slate-800/80 bg-[#050B1A]/80 px-3 py-2 text-xs no-scrollbar">
        {quickChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip.prompt)}
            className="whitespace-nowrap rounded-full border border-slate-700/80 bg-[#0A142D] px-2.5 py-1 text-[10px] font-semibold text-slate-300 hover:border-amber-400 hover:text-amber-300 transition shrink-0"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Chat Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-xs">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex flex-col ${
              msg.sender === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`relative max-w-[85%] rounded-2xl p-3.5 leading-relaxed shadow-md ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-medium rounded-tr-none'
                  : 'border border-slate-800 bg-[#09132A] text-slate-200 rounded-tl-none'
              }`}
            >
              {/* Speaker Header */}
              <div className="flex items-center justify-between mb-1.5 text-[10px] opacity-75">
                <span className="font-bold flex items-center space-x-1">
                  {msg.sender === 'assistant' ? (
                    <>
                      <Bot className="h-3 w-3 text-cyan-400 inline mr-1" />
                      <span>Prof. Athena ({msg.targetLanguage || selectedLanguage.name})</span>
                    </>
                  ) : (
                    <>
                      <User className="h-3 w-3 inline mr-1" />
                      <span>You</span>
                    </>
                  )}
                </span>
                <span>{msg.timestamp}</span>
              </div>

              {/* Message Content */}
              <div className="whitespace-pre-line text-xs font-normal">
                {msg.text}
              </div>

              {/* TTS Audio Speak Button for Assistant Replies */}
              {msg.sender === 'assistant' && (
                <div className="mt-2.5 flex items-center justify-between border-t border-slate-800 pt-2 text-[10px] text-slate-400">
                  <button
                    onClick={() => handleSpeak(msg.text)}
                    className="flex items-center space-x-1 text-cyan-400 hover:text-cyan-300"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>Listen with Native Accent</span>
                  </button>
                  {msg.source && (
                    <span className="text-[9px] text-slate-500">
                      {msg.source === 'gemini' ? 'Gemini Flash' : 'UDL Engine'}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center space-x-2 text-xs text-cyan-400 p-2">
            <Sparkles className="h-4 w-4 animate-spin text-cyan-400" />
            <span>Athena is analyzing linguistic structure...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-slate-800 bg-[#060C1B] p-3 rounded-b-3xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="flex items-center space-x-2"
        >
          <button
            type="button"
            onClick={toggleMic}
            className={`rounded-xl p-2 transition ${
              isRecording
                ? 'bg-rose-500 text-white animate-pulse'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
            title="Voice Speech Input"
          >
            {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
          </button>

          <input
            type="text"
            placeholder={`Type in ${selectedLanguage.name} or ask for translation...`}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 rounded-xl border border-slate-700 bg-[#09132A] px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
          />

          <button
            type="submit"
            disabled={!inputMessage.trim() || isLoading}
            className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 disabled:opacity-40 hover:brightness-110 active:scale-95 transition"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </div>

    </div>
  );
};
