import React from 'react';
import Contact from '../Contact/Contact';

const ContactList = ({ contacts, filteredName, onDelete }) => {
  const filteredContacts = () => {
    if (filteredName === '') {
      return contacts;
    }
    return contacts.filter((contact) =>
      contact.name.toLowerCase().includes(filteredName.toLowerCase())
    );
  };

  return (
    <ul>
      {filteredContacts().map((contact) => (
        <Contact
          key={contact.id}
          id={contact.id}
          name={contact.name}
          number={contact.number}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
};

export default ContactList;
