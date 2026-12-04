

import React, { useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/useAuth";

const AIAssistant = () => {
  const { getToken, user } = useAuth();

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: `Hello ${user?.name || ""}! I'm your EMS AI Assistant. How can I help you today?`,
    },
  ]);

  const [loading, setLoading] = useState(false);

  const API_URL = (
    import.meta.env.VITE_API_URL ||
    "http://localhost:5000"
  ).replace(/\/+$/, "");

  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const token = await getToken();

      if (!token) {
        throw new Error("Authentication token not found. Please login again.");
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
            "I couldn't generate an answer.",
        },
      ]);

    } catch (error) {
      console.error("AI CHAT ERROR:", error);

      let errorMessage =
        error.response?.data?.error ||
        error.response?.data?.message;

      if (error.response?.status === 404) {
        errorMessage =
          "AI API endpoint not found. Please check your backend deployment.";
      } else if (error.response?.status === 401) {
        errorMessage =
          "Authentication failed. Please login again.";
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
    }
  };

  const suggestions =
    user?.role === "employee"
      ? [
          "Show my leave information",
          "Show my salary information",
          "What is my department?",
        ]
      : [
          "How many employees are accessible to me?",
          "Show salary information",
          "Give me a leave summary",
          "Show department information",
        ];

  return (
    <div className="p-4 md:p-6 h-[calc(100vh-64px)] flex flex-col">

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          AI HR Assistant
        </h2>

        <p className="text-gray-500 mt-1">
          Welcome, {user?.name}. Ask questions about your EMS data.
        </p>

        <p className="text-sm text-teal-600 mt-1">
          Logged in as: {user?.role?.toUpperCase()}
        </p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 bg-white rounded-xl shadow-md p-4 overflow-y-auto space-y-4">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] md:max-w-[70%] p-3 rounded-xl whitespace-pre-wrap ${
                msg.role === "user"
                  ? "bg-teal-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              <p className="text-sm font-semibold mb-1">
                {msg.role === "user"
                  ? "You"
                  : "AI Assistant"}
              </p>

              <p className="text-sm leading-6">
                {msg.content}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="text-gray-500 text-sm">
            AI Assistant is thinking...
          </div>
        )}

      </div>

      {/* Chat Input */}
      <div className="bg-white rounded-xl shadow-md p-4 mt-4">

        <p className="text-sm text-gray-500 mb-3">
          Suggested questions:
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              disabled={loading}
              onClick={() => setMessage(suggestion)}
              className="text-xs px-3 py-2 bg-gray-100 hover:bg-teal-100 rounded-full text-gray-700 transition"
            >
              {suggestion}
            </button>
          ))}
        </div>

        <form onSubmit={handleSend} className="flex gap-2">

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask your HR question..."
            className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !message.trim()}
            className="bg-teal-600 hover:bg-teal-700 disabled:bg-gray-400 text-white px-5 py-3 rounded-lg font-semibold transition"
          >
            {loading ? "Sending..." : "Send"}
          </button>

        </form>
      </div>

    </div>
  );
};

export default AIAssistant;
