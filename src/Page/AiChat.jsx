import React, { useState } from "react";

export default function AiChat() {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [response, setResponse] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("text", text);

    if (image) {
      formData.append("image", image); // must match @FileInterceptor('image')
    }

    try {
      const res = await fetch("http://localhost:3000/ai/chat", {
        method: "POST",
        body: formData,
      });

      const data = await res.json(); // your backend returns JSON
      setResponse(data);

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>AI Chat</h2>

      <form onSubmit={handleSubmit}>
        <textarea
          placeholder="Write your text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "300px", height: "80px" }}
        />

        <br /><br />

        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
        />

        <br /><br />

        <button type="submit">Send</button>
      </form>

      <hr />

      <h3>Response:</h3>
      <pre>{JSON.stringify(response, null, 2)}</pre>
    </div>
  );
}
