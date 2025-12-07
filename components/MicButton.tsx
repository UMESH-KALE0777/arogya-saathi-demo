import React, { useState, useRef } from 'react';
import { Mic, Square, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface MicButtonProps {
  onTranscription: (text: string) => void;
  className?: string;
}

export const MicButton: React.FC<MicButtonProps> = ({ onTranscription, className }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const startRecording = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.error("Speech recognition not supported in this browser");
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;

      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'kn-IN'; // Kannada language for speech recognition

      recognition.onstart = () => {
        setIsRecording(true);
        toast("Listening...", { icon: '🎙️', duration: 2000 });
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        onTranscription(transcript);
        toast.success("Transcribed!");
        setIsProcessing(false);
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        toast.error("Speech recognition failed");
        setIsRecording(false);
        setIsProcessing(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
      setIsProcessing(true);
    } catch (error) {
      console.error("Speech recognition setup failed:", error);
      toast.error("Failed to start speech recognition");
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current && isRecording) {
      recognitionRef.current.stop();
      setIsRecording(false);
      setIsProcessing(true);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent form submission
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  return (
    <button
      type="button" // Important: prevents form submit
      onClick={handleClick}
      disabled={isProcessing}
      className={`
        relative flex items-center justify-center rounded-full transition-all duration-300 z-10
        ${isRecording 
          ? 'bg-red-500 scale-110 shadow-xl shadow-red-300 ring-4 ring-red-100' 
          : 'bg-teal-600 hover:bg-teal-700 hover:scale-105 shadow-md shadow-teal-200'
        }
        ${isProcessing ? 'bg-slate-400 cursor-not-allowed ring-0 scale-100' : ''}
        ${!className?.includes('w-') && !className?.includes('h-') ? 'w-12 h-12' : ''}
        ${className}
      `}
    >
      {/* Active Recording Animations */}
      {isRecording && (
        <>
          {/* Main pulsing ring - Ping effect */}
          <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-60 animate-ping"></span>
          
          {/* Secondary subtle pulse for constant activity feel */}
          <span className="absolute -inset-1 rounded-full bg-red-500 opacity-20 animate-pulse"></span>
        </>
      )}

      {/* Icon State */}
      <div className="relative z-20 text-white">
        {isProcessing ? (
          <Loader2 className="w-6 h-6 animate-spin" />
        ) : isRecording ? (
          <Square className="w-5 h-5 fill-current animate-pulse" />
        ) : (
          <Mic className="w-6 h-6" />
        )}
      </div>
    </button>
  );
};