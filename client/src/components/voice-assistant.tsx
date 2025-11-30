import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Languages, 
  MessageSquare,
  Radio,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Language {
  code: string;
  name: string;
  nativeName: string;
  voiceCode: string;
  region: string[];
  speakers: number;
}

interface VoiceCommand {
  command: string;
  translation: string;
  action: string;
}

export function VoiceAssistant() {
  const [selectedLanguage, setSelectedLanguage] = useState("en");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const [conversation, setConversation] = useState<{ type: 'user' | 'assistant', text: string, time: string }[]>([]);
  const [pulseAnimation, setPulseAnimation] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);

  // Fetch languages
  const { data: languagesData } = useQuery<{ languages: Language[] }>({
    queryKey: ['/api/voice/languages'],
  });

  // Fetch commands for selected language
  const { data: commandsData } = useQuery<{
    language: string;
    commands: VoiceCommand[];
    phrases: Record<string, string>;
  }>({
    queryKey: ['/api/voice/commands', selectedLanguage],
    queryFn: async () => {
      const response = await fetch(`/api/voice/commands?lang=${selectedLanguage}`);
      return response.json();
    },
  });

  useEffect(() => {
    // Check if browser supports speech recognition
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      setIsSupported(false);
      return;
    }

    // Initialize speech recognition
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;

    // Initialize speech synthesis
    synthRef.current = window.speechSynthesis;

    recognitionRef.current.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      handleVoiceCommand(text);
      
      setConversation(prev => [...prev, {
        type: 'user',
        text,
        time: new Date().toLocaleTimeString()
      }]);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
    };

    recognitionRef.current.onend = () => {
      setIsListening(false);
    };

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  useEffect(() => {
    // Update recognition language when selected language changes
    if (recognitionRef.current) {
      const lang = languagesData?.languages.find(l => l.code === selectedLanguage);
      if (lang) {
        recognitionRef.current.lang = lang.voiceCode;
      }
    }
  }, [selectedLanguage, languagesData]);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript("");
      recognitionRef.current.start();
      setIsListening(true);
      setPulseAnimation(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
      setPulseAnimation(false);
    }
  };

  const speak = (text: string) => {
    if (!synthRef.current) return;

    synthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const lang = languagesData?.languages.find(l => l.code === selectedLanguage);
    
    if (lang) {
      utterance.lang = lang.voiceCode;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    synthRef.current.speak(utterance);
  };

  const handleVoiceCommand = async (text: string) => {
    const lowerText = text.toLowerCase();
    
    console.log("Voice command received:", text);
    
    // Send query to AI backend for intelligent response
    try {
      console.log("Sending to AI backend...");
      const response = await fetch('/api/voice/query', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: text,
          language: selectedLanguage
        })
      });

      console.log("Response status:", response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("API error:", errorText);
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();
      console.log("AI response data:", data);
      const responseText = data.response;

      setResponse(responseText);
      setConversation(prev => [...prev, {
        type: 'assistant',
        text: responseText,
        time: new Date().toLocaleTimeString()
      }]);
      
      speak(responseText);

      // Still handle navigation commands
      if (lowerText.includes("petrol") || lowerText.includes("fuel") || lowerText.includes("pump")) {
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=petrol";
        }, 2000);
      } 
      else if (lowerText.includes("hospital") || lowerText.includes("medical") || lowerText.includes("emergency")) {
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=hospital";
        }, 2000);
      }
      else if (lowerText.includes("restaurant") || lowerText.includes("food") || lowerText.includes("dhaba")) {
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=restaurant";
        }, 2000);
      }
    } catch (error) {
      console.error('Voice query error:', error);
      
      // Smart fallback responses based on query
      let responseText = "";
      
      if (lowerText.includes("hello") || lowerText.includes("hi") || lowerText.includes("hey")) {
        responseText = commandsData?.phrases?.greeting || "Hello! I'm your IndiaInfoHub travel assistant. I can help you plan routes, find petrol pumps, hospitals, restaurants, and provide travel guidance. How may I assist you today?";
      }
      else if (lowerText.includes("petrol") || lowerText.includes("fuel") || lowerText.includes("pump")) {
        responseText = "I'll help you find the nearest petrol pumps. Opening the essentials section for you now.";
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=petrol";
        }, 1500);
      } 
      else if (lowerText.includes("hospital") || lowerText.includes("medical") || lowerText.includes("emergency") || lowerText.includes("ambulance")) {
        responseText = "Finding nearby hospitals and emergency services for you right away.";
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=hospital";
        }, 1500);
      }
      else if (lowerText.includes("restaurant") || lowerText.includes("food") || lowerText.includes("dhaba") || lowerText.includes("eat")) {
        responseText = "Let me show you restaurants and dhabas near your location.";
        setTimeout(() => {
          window.location.href = "/?tab=essentials&type=restaurant";
        }, 1500);
      }
      else if (lowerText.includes("route") || lowerText.includes("plan") || lowerText.includes("navigate") || lowerText.includes("direction")) {
        responseText = "I can help you plan your route! The Route Planner allows you to find the best path between any two cities in India with AI-powered recommendations.";
        setTimeout(() => {
          window.location.href = "/planner";
        }, 2000);
      }
      else if (lowerText.includes("traffic") || lowerText.includes("congestion")) {
        responseText = commandsData?.phrases?.trafficAhead || "To check traffic conditions, use the Route Planner and I'll analyze traffic patterns along your route.";
      }
      else if (lowerText.includes("weather") || lowerText.includes("rain") || lowerText.includes("temperature")) {
        responseText = "For weather updates along your route, plan your journey in the Route Planner and I'll provide weather advisories.";
      }
      else if (lowerText.includes("help") || lowerText.includes("what can you do") || lowerText.includes("how to use")) {
        responseText = "I can help you with route planning, finding petrol pumps, hospitals, restaurants, checking traffic and weather, and providing travel tips across India. Just ask me anything!";
      }
      else if (lowerText.includes("thank") || lowerText.includes("thanks")) {
        responseText = "You're welcome! Happy to help with your travel needs. Drive safe!";
      }
      else {
        responseText = "I understand you're asking about travel assistance. I can help you plan routes, find petrol pumps, hospitals, restaurants, and provide travel information. What specifically would you like to know?";
      }

      setResponse(responseText);
      setConversation(prev => [...prev, {
        type: 'assistant',
        text: responseText,
        time: new Date().toLocaleTimeString()
      }]);
      
      speak(responseText);
    }
  };

  const testGreeting = () => {
    if (commandsData?.phrases.greeting) {
      speak(commandsData.phrases.greeting);
      setConversation(prev => [...prev, {
        type: 'assistant',
        text: commandsData.phrases.greeting,
        time: new Date().toLocaleTimeString()
      }]);
    }
  };

  if (!isSupported) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          Voice Assistant is not supported in your browser. Please use Chrome, Edge, or Safari.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-4">
      {/* Enhanced Header Card */}
      <Card className="overflow-hidden border-2 shadow-lg">
        <CardHeader className="bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-purple-950/20 dark:via-background dark:to-blue-950/20 pb-4">
          <CardTitle className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Languages className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Voice Assistant</span>
                <Badge variant="secondary" className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 font-bold">22 Languages</Badge>
              </div>
              <p className="text-sm text-muted-foreground font-normal mt-1">AI-powered multilingual travel assistant</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Select Your Language</label>
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger className="border-2 hover:border-purple-300 transition-all duration-300">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                {languagesData?.languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code} className="cursor-pointer">
                    <span className="font-semibold">{lang.nativeName}</span>
                    <span className="text-muted-foreground ml-2">({lang.name})</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2">
            <Button
              onClick={isListening ? stopListening : startListening}
              variant={isListening ? "destructive" : "default"}
              className={cn(
                "flex-1 transition-all duration-300",
                isListening 
                  ? "bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 shadow-lg shadow-red-500/50" 
                  : "bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 shadow-lg hover:shadow-xl hover:scale-105"
              )}
              size="lg"
            >
              {isListening ? (
                <>
                  <Radio className="mr-2 h-5 w-5 animate-pulse" />
                  Listening...
                </>
              ) : (
                <>
                  <Mic className="mr-2 h-5 w-5" />
                  Start Voice Command
                </>
              )}
            </Button>

            <Button
              onClick={testGreeting}
              variant="outline"
              size="lg"
              disabled={isSpeaking}
            >
              {isSpeaking ? (
                <Volume2 className="h-5 w-5 animate-pulse" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </Button>
          </div>

          {transcript && (
            <Alert>
              <MessageSquare className="h-4 w-4" />
              <AlertDescription>
                <strong>You said:</strong> {transcript}
              </AlertDescription>
            </Alert>
          )}

          {response && (
            <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Assistant:</strong> {response}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Conversation History */}
      {conversation.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Conversation History</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[200px] pr-4">
              <div className="space-y-2">
                {conversation.map((msg, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      "p-3 rounded-lg text-sm",
                      msg.type === 'user' 
                        ? "bg-blue-100 dark:bg-blue-900 ml-8" 
                        : "bg-gray-100 dark:bg-gray-800 mr-8"
                    )}
                  >
                    <div className="font-semibold text-xs text-muted-foreground mb-1">
                      {msg.type === 'user' ? '👤 You' : '🤖 Assistant'} • {msg.time}
                    </div>
                    {msg.text}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}

      {/* Available Commands */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Available Voice Commands</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {commandsData?.commands.slice(0, 6).map((cmd, idx) => (
              <div
                key={idx}
                className="p-2 rounded border text-sm bg-muted/50"
              >
                <div className="font-mono text-xs text-muted-foreground">
                  {cmd.action}
                </div>
                <div className="font-medium">
                  "{cmd.translation}"
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
