
// ======================================
// JARVIS VOICE SYSTEM
// Hindi + Indian English
// ======================================

function speakText(text) {

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.rate = 0.92;
    speech.pitch = 0.90;
    speech.volume = 1;

    const voices = window.speechSynthesis.getVoices();

    // Detect Hindi script
    const hindiPattern = /[\u0900-\u097F]/;
    const isHindi = hindiPattern.test(text);

    // Select language
    const language = isHindi ? "hi-IN" : "en-IN";

    speech.lang = language;

    // Find Indian voice
    let selectedVoice = voices.find(voice =>
        voice.lang.toLowerCase() === language.toLowerCase()
    );

    // Fallback voice
    if (!selectedVoice) {
        selectedVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith(
                isHindi ? "hi" : "en-in"
            )
        );
    }

    if (selectedVoice) {
        speech.voice = selectedVoice;
    }

    window.speechSynthesis.speak(speech);
}


// ======================================
// AI CHAT FUNCTION
// ======================================

async function askAI() {

    const prompt = document.getElementById("prompt").value.trim();

    const responseBox = document.getElementById("response");

    const button = document.getElementById("sendBtn");

    if (!prompt) {

        responseBox.textContent = "Please enter your question.";

        speakText("Please enter your question.");

        return;
    }

    button.disabled = true;

    responseBox.textContent = "AI is thinking...";

    try {

        const response = await fetch(
            "http://127.0.0.1:8000/chat",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    prompt: prompt
                })
            }
        );

        if (!response.ok) {
            throw new Error("Backend request failed");
        }

        const data = await response.json();

        // Show AI response
        responseBox.textContent = data.response;

        // Speak response in Hindi or Indian English
        speakText(data.response);

    }

    catch (error) {

        responseBox.textContent =
            "Error: " + error.message +
            "\nPlease check Backend and Ollama.";

        speakText(
            "Sorry, I am unable to connect right now."
        );

    }

    finally {

        button.disabled = false;

    }
}


// ======================================
// LOAD AVAILABLE VOICES
// ======================================

function loadJarvisVoices() {
    window.speechSynthesis.getVoices();
}

loadJarvisVoices();

window.speechSynthesis.onvoiceschanged = loadJarvisVoices;
