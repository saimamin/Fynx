
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Loader2, Mic, MicOff, PhoneOff, Search, Zap, Headphones } from 'lucide-react';
import { GoogleGenAI, Modality } from '@google/genai';

// Audio Helpers for Live API
function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

export const CustomerCareBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string, sources?: any[] }[]>([
    { role: 'bot', text: 'Welcome to the FYNX AI Concierge. I can help you with branding, pricing, or set up a live creative session. How can I assist?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Live Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Using search grounding for high-end customer care
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: 'You are the Lead Concierge at FYNX Agency. Use Google Search to find relevant industry design trends if asked. Be professional, high-end, and helpful. Pricing: Starter $2.5k, Professional $5k, Premium $10k+. Guide them to the AI Lab for motion/3D tools.',
          tools: [{ googleSearch: {} }]
        }
      });
      setMessages(prev => [...prev, { 
        role: 'bot', 
        text: response.text,
        sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks
      }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'bot', text: "Connection interruption. Please contact hello@fynx.studio for immediate assistance." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const startVoiceSession = async () => {
    setIsVoiceMode(true);
    setIsConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const inputContext = new AudioContext({ sampleRate: 16000 });
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsConnecting(false);
            const source = inputContext.createMediaStreamSource(streamRef.current!);
            const scriptProcessor = inputContext.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const l = inputData.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputContext.destination);
          },
          onmessage: async (message) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              const ctx = audioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.onended = () => sourcesRef.current.delete(source);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }
          },
          onclose: () => stopVoiceSession(),
          onerror: (e) => console.error('Voice Concierge Error:', e),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Charon' } } },
          systemInstruction: 'You are the Lead Concierge at FYNX. You are high-end, polite, and very knowledgeable about design and branding. You are on a live voice call with a client. Keep responses concise and focus on brand vision.'
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e) {
      console.error(e);
      stopVoiceSession();
    }
  };

  const stopVoiceSession = () => {
    setIsVoiceMode(false);
    setIsConnecting(false);
    streamRef.current?.getTracks().forEach(t => t.stop());
    sessionRef.current?.close();
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
  };

  const suggestions = [
    "Audit my current branding",
    "Explain standard package",
    "How does the AI Lab work?",
    "Recent design trends 2025"
  ];

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      {isOpen && (
        <div className="w-80 md:w-[420px] h-[600px] bg-zinc-950/90 backdrop-blur-3xl border border-white/10 rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden mb-6 animate-slide-up">
          {/* Header */}
          <div className="p-8 border-b border-white/5 bg-gradient-to-br from-fynx-purple/10 via-fynx-blue/10 to-transparent flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                  <Sparkles className="w-6 h-6 text-fynx-purple" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-zinc-950"></div>
              </div>
              <div>
                <h4 className="font-black text-sm uppercase tracking-widest text-white">Concierge</h4>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Always Active</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
               {!isVoiceMode && (
                 <button 
                  onClick={startVoiceSession}
                  className="p-3 bg-white/5 hover:bg-white/10 text-white rounded-full transition-all border border-white/10"
                  title="Switch to Voice"
                 >
                   <Headphones className="w-4 h-4" />
                 </button>
               )}
               <button onClick={() => setIsOpen(false)} className="p-3 text-zinc-500 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages or Voice Interface */}
          <div className="flex-grow overflow-hidden relative flex flex-col">
            {isVoiceMode ? (
              <div className="flex-grow flex flex-col items-center justify-center p-12 text-center bg-black/40">
                <div className="relative mb-12">
                  <div className="absolute inset-0 bg-fynx-purple/30 rounded-full blur-3xl animate-pulse scale-150"></div>
                  <div className="relative w-32 h-32 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center">
                    {isConnecting ? <Loader2 className="w-10 h-10 text-fynx-purple animate-spin" /> : <Mic className="w-10 h-10 text-white animate-bounce" />}
                  </div>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter text-white mb-2">Live Briefing</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest leading-loose">
                  {isConnecting ? "Establishing neural link..." : "Listening... Speak naturally to discuss your brand vision."}
                </p>
                <button 
                  onClick={stopVoiceSession}
                  className="mt-12 flex items-center space-x-3 px-10 py-4 bg-red-600/20 text-red-500 border border-red-500/20 rounded-full font-black uppercase text-[10px] tracking-widest hover:bg-red-600 hover:text-white transition-all"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>End Voice Session</span>
                </button>
              </div>
            ) : (
              <>
                <div ref={scrollRef} className="flex-grow overflow-y-auto p-8 space-y-6 scrollbar-hide">
                  {messages.map((m, i) => (
                    <div key={i} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] p-6 rounded-[2rem] text-[13px] font-medium leading-relaxed shadow-xl ${
                        m.role === 'user' ? 'bg-fynx-blue text-white rounded-tr-none' : 'bg-zinc-900 text-zinc-300 rounded-tl-none border border-white/10'
                      }`}>
                        {m.text}
                      </div>
                      {m.sources && m.sources.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-2 px-2">
                           {m.sources.map((s, idx) => (
                             <a key={idx} href={s.web?.uri} target="_blank" rel="noreferrer" className="text-[9px] font-black uppercase tracking-widest text-fynx-cyan bg-fynx-cyan/10 px-2 py-1 rounded-full border border-fynx-cyan/20 hover:bg-fynx-cyan hover:text-black transition-all">
                                {s.web?.title?.substring(0, 15)}...
                             </a>
                           ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-zinc-900 p-6 rounded-[2rem] rounded-tl-none border border-white/10 flex items-center gap-3">
                        <Loader2 className="w-4 h-4 text-fynx-cyan animate-spin" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500">Thinking...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggestions Chips */}
                {messages.length < 5 && (
                  <div className="px-8 pb-4 flex flex-wrap gap-2 overflow-x-auto scrollbar-hide">
                    {suggestions.map(s => (
                      <button 
                        key={s} 
                        onClick={() => { setInput(s); handleSend(); }}
                        className="whitespace-nowrap px-4 py-2 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-400 hover:text-white hover:border-white transition-all"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          {/* Input Area (Text Mode Only) */}
          {!isVoiceMode && (
            <div className="p-6 border-t border-white/5 bg-black/40">
              <div className="relative group">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inquire about branding..."
                  className="w-full bg-zinc-900/50 border border-white/10 rounded-full px-8 py-5 text-sm font-medium focus:border-fynx-cyan outline-none transition-all pr-24 shadow-inner"
                />
                <div className="absolute right-2 top-2 flex space-x-2">
                   <button 
                    onClick={handleSend}
                    className="p-3 bg-fynx-cyan text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Trigger Button with Hover Magnetism */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-20 h-20 bg-white text-black rounded-full shadow-[0_20px_60px_rgba(0,0,0,0.4)] flex items-center justify-center hover:bg-fynx-cyan transition-all transform hover:-translate-y-4 group relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-fynx-purple to-fynx-blue opacity-0 group-hover:opacity-10 transition-opacity"></div>
        {isOpen ? (
          <X className="w-8 h-8" />
        ) : (
          <div className="relative">
             <MessageSquare className="w-8 h-8 group-hover:scale-110 transition-transform" />
             <div className="absolute -top-1 -right-1 w-3 h-3 bg-fynx-red rounded-full border-2 border-white animate-ping"></div>
          </div>
        )}
      </button>
    </div>
  );
};

export default CustomerCareBot;
