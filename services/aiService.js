const axios = require("axios");

const GROQ_API_KEY = process.env.GROQ_API_KEY;

async function categorizeExpense(title) {
    try {
        const response = await axios.post(
            "https://api.groq.com/openai/v1/chat/completions",
            {
                model:  "llama-3.1-8b-instant",

                messages: [
                    {
                        role: "user",
                        content: `
Categorize this expense into ONLY one of these categories:
Food, Travel, Rent, Shopping, Bills, Other.

Respond with only the category name.
Expense: ${title}
`
                    }
                ],
                temperature: 0
            },
            {
                headers: {
                    "Authorization": `Bearer ${GROQ_API_KEY}`,
                    "Content-Type": "application/json"
                }
            }
        );

        return response.data.choices[0].message.content.trim();

    } catch (error) {
        console.error("Groq AI Error:", error.response?.data || error.message);
        return "Other";
    }
}

module.exports = categorizeExpense;
