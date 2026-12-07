import { useState } from "react";
import { askAi } from "../services/StudentApi.jsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const AIAssistant = () => {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!question.trim()) {
      setAnswer("Please enter a question.");
      return;
    }

    try {
      const data = await askAi(question);
      setAnswer(data.answer || "");
    } catch (error) {
      setAnswer(error.message || "Unable to generate response");
    }
  };

  return (
    <div className="flex-1 p-6 flex flex-col gap-6 max-w-2xl">
      <h1 className="text-xl font-semibold tracking-tight">AI Assistant</h1>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
        />
        <Button type="submit">Ask</Button>
      </form>
      {answer && (
        <div className="p-4 rounded-lg border bg-muted/40 whitespace-pre-wrap text-sm">
          {answer}
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
