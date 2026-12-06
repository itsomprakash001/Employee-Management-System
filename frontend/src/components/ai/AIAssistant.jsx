
import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/useAuth";

const AIAssistant = () => {
  const { getToken, user } = useAuth();

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const API_URL = (
    import.meta.env.VITE_API_URL || "http://localhost:5000"
  ).replace(/\/+$/, "");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hello ${user?.name || "there"}! 👋

Welcome to your EMS AI Assistant.

I'm here to help you manage employee information, leaves, salaries, departments, attendance, and more.

How may I help you today?`,
    },
  ]);

  // Automatically scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const suggestions =
    user?.role === "employee"
      ? [
          {
            icon: "📅",
            title: "My Leave Information",
            description: "Check your leave balance and history",
            question: "Show my leave information",
          },
          {
            icon: "💰",
            title: "My Salary",
            description: "View your salary information",
            question: "Show my salary information",
          },
          {
            icon: "🏢",
            title: "My Department",
            description: "View your department details",
            question: "What is my department?",
          },
          {
            icon: "📊",
            title: "My Attendance",
            description: "Check your attendance details",
            question: "Show my attendance information",
          },
        ]
      : [
          {
            icon: "👥",
            title: "Employee Overview",
            description: "Get employee statistics",
            question: "How many employees are accessible to me?",
          },
          {
            icon: "💰",
            title: "Salary Information",
            description: "Explore salary information",
            question: "Show salary information",
          },
          {
            icon: "📅",
            title: "Leave Management",
            description: "Review employee leave records",
            question: "Give me a leave summary",
          },
          {
            icon: "🏢",
            title: "Departments",
            description: "Explore department information",
            question: "Show department information",
          },
        ];

  // Send message to AI
  const handleSend = async (e, customMessage = null) => {
    if (e) e.preventDefault();

    const userMessage = (
      customMessage || message
    ).trim();

    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const token = await getToken();

      if (!token) {
        throw new Error(
          "Authentication token not found. Please login again."
        );
      }

      const response = await axios.post(
        `${API_URL}/api/ai/ask`,
        {
          message: userMessage,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            response.data?.answer ||
            "I couldn't generate an answer. Please try again.",
        },
      ]);
    } catch (error) {
      console.error("AI CHAT ERROR:", error);

      let errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message;

      if (error.response?.status === 404) {
        errorMessage = "AI API endpoint not found. Please check your backend.";
      } else if (error.response?.status === 401) {
        errorMessage = "Authentication failed. Please login again.";
      } else if (error.response?.status === 500) {
        errorMessage =
          errorMessage || "AI server error. Please try again later.";
      } else if (!error.response) {
        errorMessage =
          "Unable to connect to the server. Please check your internet connection.";
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            errorMessage ||
            error.message ||
            "Something went wrong. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleSuggestion = (question) => {
    handleSend(null, question);
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content: `Hello ${user?.name || "there"}! 👋

Welcome back to your EMS AI Assistant.

How may I help you today?`,
      },
    ]);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-[#f5f7fb] p-3 sm:p-5 lg:p-7">

      <div className="mx-auto flex h-[calc(100vh-110px)] max-w-6xl flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 bg-white px-4 py-4 sm:px-6">

          <div className="flex items-center gap-3">

            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 text-2xl text-white shadow-md">
              🤖

              <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white bg-green-500"></span>
            </div>

            <div>
              <h1 className="text-base font-bold text-gray-800 sm:text-lg">
                EMS AI Assistant
              </h1>

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>

                <p className="text-xs font-medium text-green-600">
                  AI Assistant
                </p>

                <span className="text-xs text-gray-400">
                  • Here to help
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={clearChat}
            disabled={loading}
            className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:text-sm"
          >
            ↻ New Chat
          </button>

        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto bg-[#f8fafc] px-3 py-5 sm:px-6 sm:py-7">

          {/* Welcome section */}
          {messages.length === 1 && (
            <div className="mx-auto mb-8 max-w-2xl pt-3 text-center sm:pt-8">

              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-500 to-cyan-600 text-3xl shadow-lg shadow-teal-100">
                ✨
              </div>

              <h2 className="text-2xl font-extrabold tracking-tight text-gray-800 sm:text-3xl">
                How may I help you today?
              </h2>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-gray-500 sm:text-base">
                Your intelligent HR assistant is ready to help.
                Ask questions, explore your EMS data, and get
                instant assistance.
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="rounded-full bg-teal-50 px-3 py-1.5 text-xs font-medium text-teal-700">
                  Employee Management
                </span>
                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                  HR Assistance
                </span>
                <span className="rounded-full bg-purple-50 px-3 py-1.5 text-xs font-medium text-purple-700">
                  Smart Insights
                </span>
              </div>

            </div>
          )}

          {/* Messages */}
          <div className="mx-auto max-w-3xl space-y-6">

            {messages.map((msg, index) => (

              <div
                key={index}
                className={`flex items-start gap-2.5 sm:gap-3 ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >

                {msg.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-lg text-white shadow">
                    🤖
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-sm sm:max-w-[75%] sm:px-5 ${
                    msg.role === "user"
                      ? "rounded-tr-sm bg-teal-600 text-white"
                      : "rounded-tl-sm border border-gray-100 bg-white text-gray-700"
                  }`}
                >

                  <p
                    className={`mb-1.5 text-xs font-bold ${
                      msg.role === "user"
                        ? "text-teal-100"
                        : "text-teal-600"
                    }`}
                  >
                    {msg.role === "user"
                      ? "You"
                      : "EMS AI Assistant"}
                  </p>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7">
                    {msg.content}
                  </p>

                </div>

                {msg.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-200 text-sm font-bold text-gray-700">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                )}

              </div>
            ))}

            {/* Typing animation */}
            {loading && (
              <div className="flex items-start gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-lg text-white">
                  🤖
                </div>

                <div className="rounded-2xl rounded-tl-sm border border-gray-100 bg-white px-5 py-4 shadow-sm">

                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:150ms]"></span>
                    <span className="h-2 w-2 animate-bounce rounded-full bg-teal-500 [animation-delay:300ms]"></span>
                  </div>

                  <p className="mt-2 text-xs text-gray-400">
                    Thinking...
                  </p>

                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

          </div>
        </div>

        {/* Bottom Input Area */}
        <div className="border-t border-gray-100 bg-white px-3 py-4 sm:px-6 sm:py-5">

          <div className="mx-auto max-w-3xl">

            {/* Suggestions */}
            {messages.length === 1 && (
              <div className="mb-5">

                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-400">
                  Suggested for you
                </p>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">

                  {suggestions.map((item, index) => (

                    <button
                      key={index}
                      type="button"
                      disabled={loading}
                      onClick={() => handleSuggestion(item.question)}
                      className="group flex items-center gap-3 rounded-xl border border-gray-200 p-3 text-left transition hover:border-teal-300 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >

                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-xl transition group-hover:bg-white">
                        {item.icon}
                      </span>

                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-gray-700 group-hover:text-teal-700">
                          {item.title}
                        </span>

                        <span className="mt-0.5 block text-xs text-gray-400">
                          {item.description}
                        </span>
                      </span>

                      <span className="ml-auto text-gray-300 transition group-hover:translate-x-1 group-hover:text-teal-500">
                        →
                      </span>

                    </button>

                  ))}

                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2 transition focus-within:border-teal-400 focus-within:ring-4 focus-within:ring-teal-50"
            >

              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask me anything about your EMS..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={loading || !message.trim()}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-teal-600 text-xl text-white shadow-md transition hover:bg-teal-700 disabled:cursor-not-allowed disabled:bg-gray-300"
                aria-label="Send message"
              >
                {loading ? (
                  <span className="animate-spin text-sm">◌</span>
                ) : (
                  "➤"
                )}
              </button>

            </form>

            <p className="mt-3 text-center text-[10px] text-gray-400 sm:text-xs">
              EMS AI Assistant • Intelligent HR Support
            </p>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AIAssistant;

