import React from 'react';
import { IoPerson } from "react-icons/io5";
import { FaPhoneAlt } from "react-icons/fa";

const Contact = ({ id, name, number, onDelete }) => {
  return (
    <li style={{ marginBottom: '10px', listStyle: 'none' }}>
      <ul style={{ padding: 0, margin: 0 }}>
        <li style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <IoPerson />
          <p>{name}</p>
        </li>
        <li style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <FaPhoneAlt />
          <p>{number}</p>
        </li>
      </ul>

      <button
        onClick={() => onDelete(id)}
        style={{
          marginTop: '5px',
          padding: '5px 10px',
          border: 'none',
          borderRadius: '5px',
          backgroundColor: 'crimson',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Delete
      </button>
    </li>
  );
};

export default Contact;
