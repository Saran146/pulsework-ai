import { useState } from "react";

function AIChat() {
    const [question, setQuestion] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const sendMessage = async (e) => {
        e.preventDefault();

        if (!question.trim() || loading) return;

        const userQuestion = question.trim();

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                text: userQuestion
            }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/ai/ask",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        question: userQuestion
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || `Request failed (${response.status})`
                );
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "ai",
                    text: data.answer
                }
            ]);

        } catch (error) {
            setMessages((prev) => [
                ...prev,
                {
                    role: "error",
                    text: error.message
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 md:p-8">

            <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg overflow-hidden">

                {/* Header */}
                <div className="bg-blue-600 text-white p-5">

                    <h1 className="text-2xl font-bold">
                        Student Management AI Assistant
                    </h1>

                    <p className="text-sm mt-1">
                        Your smart assistant for student-related queries
                    </p>

                </div>

                {/* Chat Messages */}
                <div className="h-[500px] overflow-y-auto p-5 space-y-4">

                    {messages.length === 0 && (
                        <div className="text-center mt-32 text-gray-500">

                            <h2 className="text-xl font-semibold">
                                Welcome to Student Management AI!
                            </h2>

                            <p className="mt-2">
                                How can I help you today?
                            </p>

                            <p className="text-sm mt-3">
                                Ask about students, attendance, marks or records.
                            </p>

                        </div>
                    )}

                    {messages.map((message, index) => (
                        <div
                            key={index}
                            className={`flex ${
                                message.role === "user"
                                    ? "justify-end"
                                    : "justify-start"
                            }`}
                        >

                            <div
                                className={`max-w-[80%] p-4 rounded-2xl ${
                                    message.role === "user"
                                        ? "bg-blue-600 text-white"
                                        : message.role === "error"
                                        ? "bg-red-100 text-red-700"
                                        : "bg-gray-200 text-gray-800"
                                }`}
                            >

                                <p className="text-xs font-bold mb-1">
                                    {message.role === "user"
                                        ? "You"
                                        : message.role === "error"
                                        ? "Error"
                                        : "Student AI Assistant"}
                                </p>

                                <p className="whitespace-pre-wrap break-words">
                                    {message.text}
                                </p>

                            </div>

                        </div>
                    ))}

                    {loading && (
                        <div className="flex justify-start">

                            <div className="bg-gray-200 p-4 rounded-xl text-gray-600">
                                AI Assistant is thinking...
                            </div>

                        </div>
                    )}

                </div>

                {/* Message Input */}
                <form
                    onSubmit={sendMessage}
                    className="border-t p-4 flex gap-3"
                >

                    <input
                        type="text"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        placeholder="Ask about student management..."
                        className="flex-1 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        type="submit"
                        disabled={loading || !question.trim()}
                        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:bg-gray-400"
                    >
                        {loading ? "Sending..." : "Send"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default AIChat;