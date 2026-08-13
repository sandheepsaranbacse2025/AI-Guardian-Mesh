"use client";

import React from "react";
import ChatCommander from "@/components/ChatCommander";
import { MessageSquare } from "lucide-react";

export default function ChatPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 border-b border-cyan-500/15 pb-4">
        <MessageSquare className="h-6 w-6 text-brand-cyan glow-cyan" />
        <h3 className="font-display font-bold text-sm tracking-widest text-white">AI COMMANDER CONSOLE</h3>
      </div>

      <div className="max-w-4xl mx-auto">
        <ChatCommander />
      </div>
    </div>
  );
}
