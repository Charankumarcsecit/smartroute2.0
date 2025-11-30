import { VoiceAssistant } from "@/components/voice-assistant";
import { Mic } from "lucide-react";

export default function SmartFeatures() {
  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <Mic className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Voice Agent</h1>
          <p className="text-muted-foreground">
            Multilingual voice assistant supporting 22 Indian languages
          </p>
        </div>
      </div>

      <VoiceAssistant />
    </div>
  );
}
