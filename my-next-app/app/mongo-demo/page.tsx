"use client";
import { useState } from "react";

export default function MongoDemo() {
  const [title, setTitle] = useState("");

  const handleSave = async () => {
    if (!title) return alert("Add title first");

    const res = await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title }),
      headers: { "Content-Type": "application/json" },
    });

    const data = await res.json();
    alert(data.message);
    setTitle("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>MongoDB Demo</h1>
      <input
        type="text"
        placeholder="Post title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={handleSave}>Save Post</button>
    </div>
  );
}