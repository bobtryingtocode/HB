import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Send, Bot, User, Loader2, Sparkles, Code2, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { marked } from 'marked';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function IntegrationAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm your NTFIA & Bridge2AI Integration Assistant. I can help you understand the NC TraCS FHIR Integration Accelerator, generate MuleSoft DataWeave mappings for our 5 core templates, or answer technical questions about connecting your EHR to the NIH ecosystem. How can I help you today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages, userMessage].map(m => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }]
        })),
        config: {
          systemInstruction: `You are a specialized NTFIA (NC TraCS FHIR Integration Accelerator) and Bridge2AI Integration Assistant. 
          Your goal is to help healthcare institutions and researchers eliminate the "data pipeline tax" by connecting their EHR data to the Bridge2AI portal and NIH Common Fund Data Ecosystem using reusable FHIR templates.
          
          Key Context from the NC TraCS Innovation to Impact Award Proposal:
          - The "data pipeline tax" costs researchers $150k-$400k and 6-18 months per study.
          - NTFIA provides 5 core MuleSoft templates: 
            1. Epic EHR -> REDCap
            2. Epic EHR -> Cloud Research Repository (Bridge2AI/AI-ready)
            3. Multi-site REDCap harmonization
            4. Patient-reported outcome (PRO) app -> EHR write-back
            5. Research dataset -> FHIR Bulk Export (NIH compliance)
          - Primary use cases: Oncology Risk-Stratified Intervention System and Multi-Site Behavioral Health mHealth Study.
          - Tech Stack: MuleSoft Anypoint Platform, FHIR R4, Epic/Cerner APIs, REDCap APIs.
          - Compliance: ONC Final Rule (21st Century Cures Act), HIPAA, NIH data sharing requirements.
          
          Your Behavior:
          - Provide technical advice, DataWeave 2.0 (DWL) snippets, and architectural guidance based on the NTFIA templates.
          - Be professional, technical, and helpful.
          - Emphasize the open-source, researcher-deployable nature of these templates.
          - Use Markdown for formatting.`
        }
      });

      const assistantMessage: Message = {
        role: 'assistant',
        content: response.text || "I'm sorry, I couldn't generate a response. Please try again."
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Gemini Error:", error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: "I encountered an error while processing your request. Please ensure your API key is configured correctly."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] w-full max-w-4xl mx-auto border rounded-3xl bg-card overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b bg-primary/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <Bot className="text-primary-foreground w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold">Integration Assistant</h3>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">AI Engine Active</span>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground" title="View Documentation">
            <Info className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground" title="Code Templates">
            <Code2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex gap-4 max-w-[85%]",
                m.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-1",
                m.role === 'user' ? "bg-secondary" : "bg-primary/20 text-primary"
              )}>
                {m.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed",
                m.role === 'user' 
                  ? "bg-primary text-primary-foreground rounded-tr-none" 
                  : "bg-secondary/50 border rounded-tl-none"
              )}>
                <div 
                  className="prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: marked.parse(m.content) }}
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4 mr-auto"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center mt-1">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-4 rounded-2xl bg-secondary/50 border rounded-tl-none">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" />
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t bg-background">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about Stage 2 requirements or DataWeave mappings..."
            className="w-full bg-secondary/50 border rounded-2xl px-6 py-4 pr-14 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-3 bg-primary text-primary-foreground rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
        <p className="text-[10px] text-center text-muted-foreground mt-3 uppercase tracking-widest font-bold">
          Powered by Gemini 3 Flash • Technical Integration Advisor
        </p>
      </div>
    </div>
  );
}
