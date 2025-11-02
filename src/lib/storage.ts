import { EmergencyContact } from '@/types/contact';

const CONTACTS_KEY = 'sahasi_emergency_contacts';

export const saveContacts = (contacts: EmergencyContact[]) => {
  localStorage.setItem(CONTACTS_KEY, JSON.stringify(contacts));
};

export const loadContacts = (): EmergencyContact[] => {
  const stored = localStorage.getItem(CONTACTS_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const addContact = (contact: EmergencyContact) => {
  const contacts = loadContacts();
  contacts.push(contact);
  saveContacts(contacts);
};

export const deleteContact = (id: string) => {
  const contacts = loadContacts();
  const filtered = contacts.filter(c => c.id !== id);
  saveContacts(filtered);
};

export const updateContact = (id: string, updated: EmergencyContact) => {
  const contacts = loadContacts();
  const index = contacts.findIndex(c => c.id === id);
  if (index !== -1) {
    contacts[index] = updated;
    saveContacts(contacts);
  }
};
