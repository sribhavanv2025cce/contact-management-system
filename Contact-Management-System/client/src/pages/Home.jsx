import { useEffect, useMemo, useState } from "react";
import { Users, Star, BriefcaseBusiness, Plus, Search, SlidersHorizontal, ContactRound, AlertCircle } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import ContactCard from "../components/ContactCard.jsx";
import ContactForm from "../components/ContactForm.jsx";
import {
  getContacts, createContact, updateContact, removeContact
} from "../services/contactService.js";

function Home() {
  const [contacts, setContacts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All contacts");
  const [showForm, setShowForm] = useState(false);
  const [selectedContact, setSelectedContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadContacts = async () => {
    try {
      setError("");
      const data = await getContacts();
      setContacts(data);
    } catch (err) {
      setError("Could not connect to the server. Make sure the backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const filteredContacts = useMemo(() => {
    return contacts.filter((contact) => {
      const searchText = search.toLowerCase();
      const matchesSearch =
        contact.name.toLowerCase().includes(searchText) ||
        (contact.email || "").toLowerCase().includes(searchText) ||
        contact.phone.toLowerCase().includes(searchText);
      const matchesCategory =
        category === "All contacts" ||
        (category === "Favourites" ? contact.favourite : contact.category === category);
      return matchesSearch && matchesCategory;
    });
  }, [contacts, search, category]);

  const handleSave = async (formData) => {
    if (selectedContact) {
      await updateContact(selectedContact._id, formData);
    } else {
      await createContact(formData);
    }
    setShowForm(false);
    setSelectedContact(null);
    await loadContacts();
  };

  const handleEdit = (contact) => {
    setSelectedContact(contact);
    setShowForm(true);
  };

  const handleDelete = async (contact) => {
    const confirmed = window.confirm(`Delete ${contact.name} from your contacts?`);
    if (!confirmed) return;
    try {
      await removeContact(contact._id);
      await loadContacts();
    } catch {
      setError("Unable to delete this contact.");
    }
  };

  const handleFavourite = async (contact) => {
    try {
      await updateContact(contact._id, { favourite: !contact.favourite });
      await loadContacts();
    } catch {
      setError("Unable to update favourite status.");
    }
  };

  const openNewForm = () => {
    setSelectedContact(null);
    setShowForm(true);
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <section className="welcome-row">
          <div>
            <p className="eyebrow">YOUR PEOPLE, ALL IN ONE PLACE</p>
            <h1>Contacts <span>made simple.</span></h1>
            <p className="welcome-copy">Keep the people who matter just one click away.</p>
          </div>
          <button className="button button-primary add-button" onClick={openNewForm}>
            <Plus size={18} /> Add contact
          </button>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple"><Users size={19} /></div>
            <div><p>Total contacts</p><strong>{contacts.length}</strong></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon yellow"><Star size={19} /></div>
            <div><p>Favourites</p><strong>{contacts.filter((c) => c.favourite).length}</strong></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon blue"><BriefcaseBusiness size={19} /></div>
            <div><p>Work contacts</p><strong>{contacts.filter((c) => c.category === "Work").length}</strong></div>
          </div>
        </section>

        <section className="contacts-section">
          <div className="section-heading">
            <div>
              <h2>Your contact list</h2>
              <p>Browse and manage your saved connections.</p>
            </div>
            <span className="result-count">{filteredContacts.length} {filteredContacts.length === 1 ? "contact" : "contacts"}</span>
          </div>

          <div className="toolbar">
            <div className="search-box">
              <Search size={18} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, email or phone..." />
            </div>
            <div className="filter-box">
              <SlidersHorizontal size={16} />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All contacts</option>
                <option>Favourites</option>
                <option>Personal</option>
                <option>Work</option>
                <option>Family</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          {error && <div className="error-banner"><AlertCircle size={17} /> {error}</div>}
          {loading ? (
            <div className="empty-state"><p>Loading contacts...</p></div>
          ) : filteredContacts.length > 0 ? (
            <div className="contact-grid">
              {filteredContacts.map((contact, index) => (
                <ContactCard key={contact._id} contact={contact} index={index}
                  onEdit={handleEdit} onDelete={handleDelete} onFavourite={handleFavourite} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><ContactRound size={27} /></div>
              <h3>{contacts.length === 0 ? "Your contact list is empty" : "No contacts found"}</h3>
              <p>{contacts.length === 0 ? "Add your first contact to get started." : "Try another search or category."}</p>
              {contacts.length === 0 && <button className="button button-primary" onClick={openNewForm}><Plus size={17} /> Add your first contact</button>}
            </div>
          )}
        </section>
        <footer>Contactly <span>·</span> A simple way to stay connected</footer>
      </main>

      {showForm && (
        <ContactForm selectedContact={selectedContact} onSave={handleSave}
          onClose={() => { setShowForm(false); setSelectedContact(null); }} />
      )}
    </div>
  );
}

export default Home;
