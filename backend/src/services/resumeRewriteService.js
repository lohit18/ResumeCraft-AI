const groq = require("../config/groq");

const rewritePrompt =
require("./prompts/rewritePrompt");


const rewriteResume = async (payload) => {

    try {

        const {
            resumeText,
            jobDescription
        } = payload;


        console.log(
            "Resume received:",
            resumeText.length
        );


        console.log(
            "Job Description received:",
            jobDescription.length
        );


        const completion = await groq.chat.completions.create({

            model:
            "openai/gpt-oss-120b",
            temperature: 0.3,
            max_completion_tokens: 8000,
            reasoning_effort: "low",
            messages: [

                {

                    role: "user",

                    content:
                    rewritePrompt(
                        resumeText,
                        jobDescription
                    )

                }

            ]

        });



        const content = completion.choices[0].message.content;

        console.log("Finish reason:", completion.choices[0].finish_reason);
        console.log("Content length:", content ? content.length : 0);

        if (!content) {
            throw new Error("AI returned an empty response");
        }
        
        const cleanedContent =
        content
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();



        return JSON.parse(
            cleanedContent
        );


    } catch(error) {

        throw error;

    }

};



module.exports = {

    rewriteResume

};