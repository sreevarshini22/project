import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Plus, Trash2, Phone, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { EmergencyContact } from '@/types/contact';
import { loadContacts, saveContacts, deleteContact } from '@/lib/storage';
import { toast } from '@/hooks/use-toast';

const Contacts = () => {
  const navigate = useNavigate();
  const [contacts, setContacts] = useState<EmergencyContact[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newContact, setNewContact] = useState<Partial<EmergencyContact>>({
    name: '',
    phone: '',
    email: '',
    relation: '',
  });

  useEffect(() => {
    setContacts(loadContacts());
  }, []);

  const handleAddContact = () => {
    if (!newContact.name || !newContact.phone) {
      toast({
        title: "Missing Information",
        description: "Please provide name and phone number.",
        variant: "destructive",
      });
      return;
    }

    if (contacts.length >= 5) {
      toast({
        title: "Maximum Contacts Reached",
        description: "You can only add up to 5 emergency contacts.",
        variant: "destructive",
      });
      return;
    }

    const contact: EmergencyContact = {
      id: Date.now().toString(),
      name: newContact.name,
      phone: newContact.phone,
      email: newContact.email || '',
      relation: newContact.relation || '',
    };

    const updated = [...contacts, contact];
    setContacts(updated);
    saveContacts(updated);
    setNewContact({ name: '', phone: '', email: '', relation: '' });
    setIsAdding(false);
    
    toast({
      title: "Contact Added",
      description: `${contact.name} has been added to emergency contacts.`,
    });
  };

  const handleDeleteContact = (id: string) => {
    deleteContact(id);
    setContacts(contacts.filter(c => c.id !== id));
    toast({
      title: "Contact Removed",
      description: "Emergency contact has been removed.",
    });
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Emergency Contacts</h1>
            <p className="text-muted-foreground">Add up to 5 emergency contacts</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Your Contacts ({contacts.length}/5)</CardTitle>
                <CardDescription>
                  These contacts will be alerted in case of emergency
                </CardDescription>
              </div>
              {!isAdding && contacts.length < 5 && (
                <Button onClick={() => setIsAdding(true)} size="sm">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Contact
                </Button>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {isAdding && (
              <div className="space-y-4 p-4 border rounded-lg bg-muted/50">
                <h3 className="font-semibold">New Contact</h3>
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    value={newContact.name}
                    onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
                    placeholder="Enter name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={newContact.phone}
                    onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
                    placeholder="Enter phone number"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email (Optional)</Label>
                  <Input
                    id="email"
                    type="email"
                    value={newContact.email}
                    onChange={(e) => setNewContact({ ...newContact, email: e.target.value })}
                    placeholder="Enter email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="relation">Relation (Optional)</Label>
                  <Input
                    id="relation"
                    value={newContact.relation}
                    onChange={(e) => setNewContact({ ...newContact, relation: e.target.value })}
                    placeholder="e.g., Mother, Friend, Colleague"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddContact} className="flex-1">
                    Save Contact
                  </Button>
                  <Button variant="outline" onClick={() => setIsAdding(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {contacts.length === 0 && !isAdding && (
              <div className="text-center py-12 text-muted-foreground">
                <User className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No emergency contacts added yet.</p>
                <p className="text-sm">Add at least one contact to use emergency features.</p>
              </div>
            )}

            {contacts.map((contact) => (
              <div
                key={contact.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex-1">
                  <h4 className="font-semibold flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {contact.name}
                  </h4>
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Phone className="h-3 w-3" />
                    {contact.phone}
                  </p>
                  {contact.relation && (
                    <p className="text-xs text-muted-foreground mt-1">
                      {contact.relation}
                    </p>
                  )}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDeleteContact(contact.id)}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Contacts;
