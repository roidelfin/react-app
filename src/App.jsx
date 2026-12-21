
import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

// 1. Connect to Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(
    supabaseUrl,
    supabaseKey
);

function App() {

    // 2. React states
    const [message, setMessage] = useState("");
    const [displayText, setDisplayText] = useState("");

    // 3. Save message
    async function addMessage() {

        if (!message.trim()) {
            alert("Please enter a message.");
            return;
        }

        const { error } = await supabase
            .from("messages")
            .insert([
                { content: message.trim() }
            ]);

        if (error) {
            alert(error.message);
        }
        else {
            alert("Message saved!");
            setMessage("");
        }
    }

    // 4. Retrieve messages
    async function showMessages() {

        const { data, error } = await supabase
            .from("messages")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            alert(error.message);
        }
        else {

            const result = data
                .map((item) => item.content)
                .join("\n");

            setDisplayText(result);
        }
    }

    // 5. Webpage
    return (

        <div>

            <h1>Message Database</h1>

            <input
                type="text"
                placeholder="Enter message"
                value={message}
                onChange={(event) =>
                    setMessage(event.target.value)
                }
            />

            <button onClick={addMessage}>
                ADD
            </button>

            <button onClick={showMessages}>
                SHOW
            </button>

            <textarea
                rows="5"
                value={displayText}
                readOnly
            />

        </div>

    );

}

export default App;
