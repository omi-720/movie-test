import React, { useState } from "react";

export default function PlanForm() {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");

  return (
    <div style={{ 
      fontFamily: "Arial, sans-serif", 
      maxWidth: 400, 
      margin: "20px auto", 
      padding: 20, 
      border: "2px solid #ccc", 
      borderRadius: 8 
    }}>
      <h2>Plan Your Movie Night</h2>

      {/* Movie Title Input */}
      <label style={{ display: "block", marginBottom: 8 }}>
        Movie Title (max 30 chars):
        <input
          type="text"
          maxLength={30}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ 
            width: "100%", 
            padding: 8, 
            marginTop: 4, 
            boxSizing: "border-box" 
          }}
          placeholder="Enter movie title"
        />
      </label>
      <div style={{ fontSize: 12, color: "#666", marginBottom: 16 }}>
        {title.length} / 30 characters
      </div>

      {/* Date Input */}
      <label style={{ display: "block", marginBottom: 8 }}>
        Date:
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ 
            width: "100%", 
            padding: 8, 
            marginTop: 4, 
            boxSizing: "border-box" 
          }}
        />
      </label>

      {/* Location Input */}
      <label style={{ display: "block", marginBottom: 16 }}>
        Location:
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ 
            width: "100%", 
            padding: 8, 
            marginTop: 4, 
            boxSizing: "border-box" 
          }}
          placeholder="Enter location"
        />
      </label>

      {/* Live Preview */}
      <div style={{ 
        borderTop: "1px solid #ccc", 
        paddingTop: 16,
        backgroundColor: "#f9f9f9",
        borderRadius: 4
      }}>
        <h3>Preview</h3>
        <p><strong>Movie:</strong> {title || "(not set)"}</p>
        <p><strong>Date:</strong> {date || "(not set)"}</p>
        <p><strong>Location:</strong> {location || "(not set)"}</p>
      </div>
    </div>
  );
}
