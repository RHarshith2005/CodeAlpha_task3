import { Mic } from 'lucide-react';

export default function VoiceButton({ onClick }: { onClick: () => void }) {
  return (
    <button className="voice-button" onClick={onClick} aria-label="Create task by voice">
      <Mic size={26} />
    </button>
  );
}
