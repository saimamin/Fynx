import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality } from '@google/genai';
import { Mic, MicOff, PhoneOff, Volume2, Sparkles, Loader2 } from 'lucide-react';

// Audio Helpers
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

export const LiveConsultant: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const startSession = async () => {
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
            console.log('Consultant Connected');
            setIsActive(true);
            setIsConnecting(false);
            
            // Stream microphone to model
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
              setIsSpeaking(true);
              const ctx = audioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              
              const buffer = await decodeAudioData(decode(audioData), ctx, 24000, 1);
              const source = ctx.createBufferSource();
              source.buffer = buffer;
              source.connect(ctx.destination);
              source.onended = () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setIsSpeaking(false);
              };
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
            }
            
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => stopSession(),
          onerror: (e) => console.error('Consultant Error:', e),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
          systemInstruction: 'You are Alex, the Principal Design Consultant at FYNX. You are professional, creative, and extremely helpful. You are speaking with a potential high-value client. Your goal is to understand their brand vision and explain how FYNX can help them scale through design. Be concise and charismatic.'
        }
      });
      
      sessionRef.current = await sessionPromise;
    } catch (e) {
      console.error(e);
      setIsConnecting(false);
    }
  };

  const stopSession = () => {
    setIsActive(false);
    setIsConnecting(false);
    streamRef.current?.getTracks().forEach(t => t.stop());
    sessionRef.current?.close();
    sourcesRef.current.forEach(s => s.stop());
    sourcesRef.current.clear();
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-8 p-12 bg-black/40 rounded-3xl border border-white/5 backdrop-blur-md">
      <div className="relative">
        {/* Animated Rings */}
        {isActive && (
          <>
            <div className="absolute inset-0 bg-fynx-orange/20 rounded-full blur-2xl animate-ping"></div>
            <div className="absolute -inset-4 border border-fynx-orange/20 rounded-full animate-pulse"></div>
          </>
        )}
        
        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 shadow-2xl ${
          isActive ? 'bg-fynx-orange scale-110' : 'bg-zinc-800'
        }`}>
          {isConnecting ? (
            <Loader2 className="w-12 h-12 text-white animate-spin" />
          ) : isActive ? (
            <Sparkles className={`w-12 h-12 text-white ${isSpeaking ? 'animate-bounce' : ''}`} />
          ) : (
            <Volume2 className="w-12 h-12 text-zinc-500" />
          )}
        </div>
      </div>

      <div className="text-center max-w-sm">
        <h3 className="text-2xl font-bold mb-2">
          {isActive ? 'Connected to Alex' : 'Live Design Sync'}
        </h3>
        <p className="text-zinc-500 text-sm leading-relaxed">
          {isActive 
            ? 'Start speaking to discuss your brand vision. Our AI consultant is listening.' 
            : 'Experience our real-time design briefing. Talk directly to our lead AI consultant about your next project.'}
        </p>
      </div>

      <div className="flex space-x-4">
        {!isActive ? (
          <button
            onClick={startSession}
            disabled={isConnecting}
            className="flex items-center space-x-3 px-8 py-4 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-fynx-orange hover:text-white transition-all rounded-full disabled:opacity-50"
          >
            <Mic className="w-4 h-4" />
            <span>Start Briefing</span>
          </button>
        ) : (
          <button
            onClick={stopSession}
            className="flex items-center space-x-3 px-8 py-4 bg-red-600 text-white font-black uppercase text-xs tracking-widest hover:bg-red-700 transition-all rounded-full"
          >
            <PhoneOff className="w-4 h-4" />
            <span>End Session</span>
          </button>
        )}
      </div>

      {isActive && (
        <div className="flex items-center space-x-2 text-[10px] font-bold text-fynx-orange uppercase tracking-widest animate-pulse">
          <div className="w-2 h-2 bg-fynx-orange rounded-full"></div>
          <span>Live Audio Stream Active</span>
        </div>
      )}
    </div>
  );
};
