import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Volume2,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Bot,
  User,
  Flame,
  CheckCircle,
  HelpCircle,
} from 'lucide-react';
import { speakText, getSpeechRecognitionConstructor } from '../utils/speech';

interface Message {
  id: string;
  sender: 'user' | 'teacher';
  text: string;
  timestamp: string;
  feedback?: {
    corrections?: string[];
    grammarTips?: string[];
    vocabularySuggestions?: string[];
    fluencyScore?: number;
    grammarScore?: number;
  };
}

interface ConversationPracticeModalProps {
  initialLanguage?: string;
  onClose: () => void;
}

export const ConversationPracticeModal: React.FC<ConversationPracticeModalProps> = ({
  initialLanguage = 'English',
  onClose,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState<string>(initialLanguage);
  const [scenario, setScenario] = useState<string>('Academic & Cultural Exchange');
  const [learnerLevel, setLearnerLevel] = useState<string>('B2');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);

  const chatEndRef = useRef<HTMLDivElement>(null);

  const teacherProfiles: Record<
    string,
    { name: string; title: string; avatar: string; greeting: string; code: string }
  > = {
    English: {
      name: 'Prof. Athena Wright',
      title: 'Chair of Global Anglophone Studies',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      greeting:
        'Welcome to our seminar room at the University of Diverse Languages. Today, we will engage in elevated analytical discourse. What topic shall we scrutinize?',
      code: 'en',
    },
    Urdu: {
      name: 'Dr. Tariq Al-Hashimi',
      title: 'Director of South Asian Linguistics & Adab',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      greeting:
        'خوش آمدید! زبانِ اردو کی نفاست اور شائستگی میں آپ کا خیرمقدم ہے۔ آج کی نشست میں آپ کس علمی یا ادبی موضوع پر گفتگو کا آغاز فرمائیں گے؟',
      code: 'ur',
    },
    French: {
      name: 'Prof. Amélie Rochefort',
      title: 'Fellow in Romance Philology',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
      greeting:
        'Bienvenue à notre salon linguistique. Je suis ravie de poursuivre cet échange. De quelle question socioculturelle ou diplomatique souhaiteriez-vous débattre aujourd’hui ?',
      code: 'fr',
    },
    Chinese: {
      name: 'Master Li Chengyu',
      title: 'Professor of Sinology & HSK Evaluator',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
      greeting:
        '欢迎来到多元语言大学！(Huānyíng lái dào Duōyuán Yǔyán Dàxué!) 今天让我们在轻松而严谨的对话中提升你的汉语口语水平。请问你准备好开始了吗？',
      code: 'zh',
    },
  };

  const currentTeacher = teacherProfiles[selectedLanguage] || teacherProfiles.English;

  // Initialize teacher greeting when language changes
  useEffect(() => {
    setMessages([
      {
        id: 'init-1',
        sender: 'teacher',
        text: currentTeacher.greeting,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  }, [selectedLanguage]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (userTextToSend?: string) => {
    const text = (userTextToSend || inputText).trim();
    if (!text || isSending) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsSending(true);

    try {
      const historyPayload = messages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          targetLanguage: selectedLanguage,
          scenario,
          learnerLevel,
          history: historyPayload,
        }),
      });

      const data = await res.json();

      const teacherReply: Message = {
        id: `reply-${Date.now()}`,
        sender: 'teacher',
        text: data.reply || 'Thank you for your thoughts. Let us proceed.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        feedback: data.feedback,
      };

      setMessages((prev) => [...prev, teacherReply]);

      if (autoSpeak) {
        speakText(data.reply, currentTeacher.code);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'teacher',
          text: 'The academic audio link was temporarily interrupted. Let us resume.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const toggleMic = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRec = getSpeechRecognitionConstructor();
    if (!SpeechRec) {
      alert('Microphone speech recognition is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRec();
    const langMap: Record<string, string> = {
      English: 'en-US',
      Urdu: 'ur-PK',
      French: 'fr-FR',
      Chinese: 'zh-CN',
    };
    recognition.lang = langMap[selectedLanguage] || 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputText(transcript);
      setIsRecording(false);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognition.start();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-2 sm:p-6 backdrop-blur-md animate-fade-in">
      <div className="relative flex h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-amber-500/30 bg-[#070B19] text-slate-100 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0A1128] px-6 py-4">
          <div className="flex items-center space-x-3">
            <img
              src={currentTeacher.avatar}
              alt={currentTeacher.name}
              className="h-11 w-11 rounded-full border-2 border-amber-500/50 object-cover shadow-[0_0_10px_rgba(245,158,11,0.3)]"
            />
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-bold text-slate-100 text-sm sm:text-base">{currentTeacher.name}</h3>
                <span className="flex items-center space-x-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400 border border-emerald-500/30">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Active Tutor</span>
                </span>
              </div>
              <p className="text-xs text-slate-400">{currentTeacher.title}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-amber-300 focus:border-amber-500 focus:outline-none"
            >
              <option value="English">English 🇬🇧</option>
              <option value="Urdu">Urdu 🇵🇰</option>
              <option value="French">French 🇫🇷</option>
              <option value="Chinese">Chinese 🇨🇳</option>
            </select>

            {/* Auto speak toggle */}
            <button
              onClick={() => setAutoSpeak(!autoSpeak)}
              title={autoSpeak ? 'Auto Voice Playback ON' : 'Auto Voice Playback OFF'}
              className={`rounded-lg border p-1.5 text-xs transition-colors ${
                autoSpeak ? 'border-cyan-500/40 bg-cyan-950/40 text-cyan-300' : 'border-slate-700 text-slate-500'
              }`}
            >
              <Volume2 className="h-4 w-4" />
            </button>

            <button
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Secondary Bar: Scenario & CEFR Target */}
        <div className="flex flex-wrap items-center justify-between border-b border-slate-800/80 bg-[#050813] px-6 py-2 text-xs">
          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Scenario:</span>
            <select
              value={scenario}
              onChange={(e) => setScenario(e.target.value)}
              className="rounded border border-slate-800 bg-slate-900 px-2 py-1 text-slate-200"
            >
              <option value="Academic & Cultural Exchange">Academic & Cultural Exchange</option>
              <option value="Diplomatic Negotiation & Leadership">Diplomatic Negotiation & Leadership</option>
              <option value="High-Register Daily Etiquette (Adab)">High-Register Daily Etiquette</option>
              <option value="Job Interview at Global Embassy">Job Interview at Global Embassy</option>
              <option value="Philosophy, Art & Literature Debate">Philosophy, Art & Literature Debate</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 mt-1 sm:mt-0">
            <span className="text-slate-400">CEFR Target:</span>
            <div className="flex space-x-1">
              {['B1', 'B2', 'C1', 'C2'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setLearnerLevel(lvl)}
                  className={`rounded px-2 py-0.5 font-mono text-[11px] font-bold transition-colors ${
                    learnerLevel === lvl
                      ? 'bg-amber-500 text-slate-950'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Messages Log */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-1`}
              >
                <div className="flex items-center space-x-2 px-1 text-[11px] text-slate-400">
                  <span>{isUser ? 'Learner (Ahmed)' : currentTeacher.name}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>

                <div
                  className={`relative max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                    isUser
                      ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-slate-950 font-medium rounded-tr-none shadow-[0_4px_20px_rgba(245,158,11,0.2)]'
                      : 'border border-slate-800 bg-[#0C1226] text-slate-100 rounded-tl-none shadow-lg'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>

                  {!isUser && (
                    <button
                      onClick={() => speakText(msg.text, currentTeacher.code)}
                      className="mt-2.5 flex items-center space-x-1 text-xs text-cyan-400 hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      <span>Listen to Pronunciation</span>
                    </button>
                  )}
                </div>

                {/* Real-Time Teacher Linguistic Feedback Card */}
                {msg.feedback && (
                  <div className="mt-1 w-full max-w-[85%] rounded-xl border border-amber-500/20 bg-amber-950/20 p-3 text-xs space-y-2 animate-fade-in">
                    <div className="flex items-center justify-between border-b border-amber-500/20 pb-1.5">
                      <div className="flex items-center space-x-1.5 text-amber-300 font-bold">
                        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                        <span>Teacher's Linguistic Feedback</span>
                      </div>
                      <div className="flex space-x-2">
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-emerald-400">
                          Fluency: {msg.feedback.fluencyScore}%
                        </span>
                        <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] text-cyan-400">
                          Grammar: {msg.feedback.grammarScore}%
                        </span>
                      </div>
                    </div>

                    {msg.feedback.corrections && msg.feedback.corrections.length > 0 && (
                      <div>
                        <span className="font-semibold text-red-300">Refinements:</span>
                        <ul className="list-disc list-inside text-slate-300 space-y-0.5 mt-0.5">
                          {msg.feedback.corrections.map((c, i) => (
                            <li key={i}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {msg.feedback.grammarTips && msg.feedback.grammarTips.length > 0 && (
                      <p className="text-slate-400 italic">
                        💡 {msg.feedback.grammarTips.join(' ')}
                      </p>
                    )}

                    {msg.feedback.vocabularySuggestions && msg.feedback.vocabularySuggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1 items-center pt-1">
                        <span className="text-amber-400 font-medium">Vocabulary expansion:</span>
                        {msg.feedback.vocabularySuggestions.map((term, i) => (
                          <span key={i} className="rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-200 text-[10px]">
                            {term}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {isSending && (
            <div className="flex items-center space-x-2 text-xs text-amber-400 animate-pulse">
              <Bot className="h-4 w-4" />
              <span>{currentTeacher.name} is evaluating and formulating a response...</span>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <div className="border-t border-slate-800 bg-[#0A1128] p-4">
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
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all ${
                isRecording
                  ? 'border-red-500 bg-red-500/20 text-red-400 animate-pulse'
                  : 'border-slate-700 bg-slate-800 text-slate-300 hover:border-cyan-500 hover:text-cyan-400'
              }`}
              title={isRecording ? 'Listening...' : 'Hold or click to speak with voice'}
            >
              {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`Speak or type in ${selectedLanguage} to ${currentTeacher.name}...`}
              className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none"
            />

            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-slate-950 transition-all hover:bg-amber-400 disabled:opacity-40"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
