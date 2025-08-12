import React, { useState } from 'react';

const allGuests = ["Alice", "Bob", "Charlie", "Dana", "Eve"];

export default function GuestList() {
  const [guests, setGuests] = useState([]);

  function addRandomGuest() {
    if (guests.length === allGuests.length) {
      alert("All guests have been added!");
      return;
    }

    let randomName;
    do {
      randomName = allGuests[Math.floor(Math.random() * allGuests.length)];
    } while (guests.includes(randomName));

    setGuests(prev => [...prev, randomName]);
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: 300, margin: '20px auto', padding: 20, border: '2px solid #333', borderRadius: 8 }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>Astronauts List</h2>
      <button
        onClick={addRandomGuest}
        style={{
          display: 'block',
          margin: '10px auto',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: 4,
          cursor: 'pointer',
          fontSize: 16,
          fontWeight: 'bold'
        }}
      >
        Add Astronauts
      </button>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {guests.map((guest, idx) => (
          <li
            key={idx}
            style={{
              backgroundColor: '#f0f0f0',
              margin: '6px 0',
              padding: '8px 12px',
              borderRadius: 4,
              textAlign: 'center',
              fontWeight: '500'
            }}
          >
            {guest}
          </li>
        ))}
      </ul>
    </div>
  );
}
