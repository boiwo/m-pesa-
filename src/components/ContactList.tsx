import React from 'react';
import { Contact } from '../types';

interface ContactListProps {
  contacts: Contact[];
  onSelectContact: (contact: Contact) => void;
}

export const ContactList: React.FC<ContactListProps> = ({ contacts, onSelectContact }) => {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-medium text-gray-700 mb-3">Recent Contacts</h3>
      {contacts.map(contact => (
        <button
          key={contact.id}
          onClick={() => onSelectContact(contact)}
          className="w-full flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-medium">
            {contact.avatar}
          </div>
          <div className="flex-1 text-left">
            <p className="font-medium text-gray-900">{contact.name}</p>
            <p className="text-sm text-gray-600">{contact.phone}</p>
          </div>
        </button>
      ))}
    </div>
  );
};