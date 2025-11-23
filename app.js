
const API_KEY = "";

async function generateStoryWithAI(name, age, theme, mood, rhyme, request, length) {

    const prompt = `
Write a ${length} children's bedtime story.

Child’s name: ${name}
Age: ${age}
Theme: ${theme}
Mood: ${mood}
Should the story rhyme: ${rhyme}
Special request: ${request}

Write it in 3–6 paragraphs and with cozy magical style.
    `;

    try {
        const response = await fetch("https://api.openai.com/v1/responses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                input: prompt
            })
        });

        const data = await response.json();
        console.log(data); // 👈 du har vist denne — godt!

        // ✔ NEW ACCESS PATH (WORKS WITH YOUR API RESPONSE)
        if (data.output && data.output[0] && data.output[0].content) {
            return data.output[0].content[0].text;
        }

        return "Story could not be generated.";
    }
    catch (err) {
        console.error("AI error:", err);
        return "Story could not be generated.";
    }
}


async function generateStory() {
    const name = document.getElementById("childName").value;
    const age = document.getElementById("childAge").value;
    const theme = document.getElementById("storyTheme").value;
    const mood = document.getElementById("storyMood").value;
    const rhyme = document.getElementById("storyRhyme").value;
    const request = document.getElementById("specialRequest").value;
    const length = document.getElementById("storyLength").value;

    const storyText = await generateStoryWithAI(name, age, theme, mood, rhyme, request, length);

    const out = document.getElementById("storyOutput");
    out.innerText = storyText;
    out.style.display = "block";

    generateStoryImage(theme);
}


function generateStoryImage(theme) {
    const randomId = Math.floor(Math.random() * 999999);
    const prompt = `Cute children's book illustration of ${theme}, watercolor, soft colors, cozy storybook style`;
    const imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?seed=${randomId}&width=1000&height=600`;

    const img = document.getElementById("storyImg");
    img.src = imgUrl;
    img.style.display = "block";
}
