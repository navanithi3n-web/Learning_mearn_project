import ai from "../config/gemini.js";
import sanitizeOutput from "../utils/sanitizeOutput.js";
export const askGemini = async (req, res) => {
    try {

        // Validate the request body
        const { question } = req.body;
        if( !question ||typeof question !== "string" ||question.trim() === "" ){
            return res.status(400).json({ message: "please enter the question" });
        }
        // Generate a response using the Gemini API
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: question.trim()
        });
        // Send the generated response back to the client
        const answer = sanitizeOutput(response.text ||"");
        res.status(200).json({ 
           success: true,
            answer:answer

        });
    }
    catch (error) {
        console.error("Gemini API error:", error);
        return res.status(500).json({ 
            success: false,
            message: "unable to generate response",
        });
    }}