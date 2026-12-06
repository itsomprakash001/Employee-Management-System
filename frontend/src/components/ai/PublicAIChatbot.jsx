
import React, { useState, useRef, useEffect } from "react";
import axios from "axios";

const PublicAIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi there! 👋 Welcome to Employee Management System.\n\nI'm your EMS AI Assistant. I can help you understand our platform, explore features, and guide you through creating your company account.\n\nHow may I help you today?",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading, isOpen]);

  const suggestions = [
    "What is EMS?",
    "What features does EMS provide?",
    "How can I register my company?",
    "How does employee management work?",
  ];

  const sendMessage = async (e, customMessage = null) => {
    if (e) e.preventDefault();

    const text = (customMessage || message).trim();

    if (!text || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/ai/public-ask`,
        { message: text },
        {
          headers: {
            "Content-Type": "application/json",
          },
          timeout: 30000,
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            response.data?.answer ||
            "Sorry, I couldn't generate an answer. Please try again.",
        },
      ]);
    } catch (error) {
      console.error("PUBLIC AI CHAT ERROR:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            "I'm temporarily unavailable. Please try again later or contact our support team.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100]">

      {/* Floating Chat Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open EMS AI Assistant"
          className="group relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 text-3xl text-white shadow-2xl transition duration-300 hover:scale-110"
        >
          🤖

          <span className="absolute -left-36 top-3 hidden whitespace-nowrap rounded-xl bg-white px-3 py-2 text-xs font-bold text-gray-700 shadow-lg group-hover:block">
            How may I help you? 👋
          </span>

          <span className="absolute right-0 top-0 h-4 w-4 rounded-full border-2 border-white bg-green-400" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="flex h-[min(550px,calc(100dvh-100px))] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-4 text-white">

            <div className="flex items-center gap-3">
              <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-2xl">
                🤖
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-teal-600 bg-green-400" />
              </div>

              <div>
                <h3 className="font-bold">
                  EMS AI Assistant
                </h3>
                <p className="text-xs text-teal-50">
                  Online • Here to help
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg px-3 py-2 text-xl transition hover:bg-white/20"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-4">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex items-start gap-2 ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-sm text-white">
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-3 py-3 text-sm leading-6 ${
                    msg.role === "user"
                      ? "rounded-tr-sm bg-teal-600 text-white"
                      : "rounded-tl-sm border border-gray-100 bg-white text-gray-700 shadow-sm"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-white">
                  🤖
                </div>

                <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
                  <div className="flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:150ms]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          {messages.length === 1 && (
            <div className="border-t border-gray-100 bg-white px-3 py-3">
              <p className="mb-2 text-xs font-semibold text-gray-500">
                Suggested questions
              </p>

              <div className="flex flex-wrap gap-2">
                {suggestions.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(null, item)}
                    className="rounded-full border border-teal-100 bg-teal-50 px-3 py-2 text-xs text-teal-700 transition hover:bg-teal-100 disabled:opacity-50"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-gray-200 bg-white p-3"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask me anything..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-3 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              className="rounded-xl bg-teal-600 px-4 text-white transition hover:bg-teal-700 disabled:bg-gray-300"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <div className="bg-white pb-2 text-center text-[10px] text-gray-400">
            Powered by EMS AI
          </div>

        </div>
      )}
    </div>
  );
};

export default PublicAIChatbot;
