
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from "react-router-dom";

import Navbar from "./components/Navbar.jsx";

import Dashboard from "./pages/Dashboard.jsx";
import AllContacts from "./pages/AllContacts.jsx";
import Favourites from "./pages/Favourites.jsx";
import Birthdays from "./pages/Birthdays.jsx";
import Categories from "./pages/Categories.jsx";
import Settings from "./pages/Settings.jsx";
import ContactDetails from "./pages/ContactDetails.jsx";

import {
  getContacts,
  addContact,
  updateContact,
  deleteContact
} from "./services/contactService.js";

import "./App.css";

function AppContent() {
  const [contacts, setContacts] = useState([]);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  const loadContacts = async () => {
    try {
      const data = await getContacts();
      setContacts(data);
    } catch (error) {
      console.log("Loading contacts error:", error);
      alert("Unable to load contacts. Check your backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", String(darkMode));
  }, [darkMode]);

  const handleAdd = async (data) => {
    await addContact(data);
    await loadContacts();
  };

  const handleUpdate = async (id, data) => {
    await updateContact(id, data);
    await loadContacts();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact?")) {
      return;
    }

    try {
      await deleteContact(id);
      await loadContacts();
      navigate("/contacts");
    } catch (error) {
      console.log(error);
      alert("Unable to delete contact");
    }
  };

  const handleFavourite = async (contact) => {
    try {
      await updateContact(contact._id, {
        favourite: !contact.favourite
      });
      await loadContacts();
    } catch (error) {
      console.log(error);
      alert("Unable to update favourite");
    }
  };

  const handleEdit = (contact) => {
    navigate("/contacts", {
      state: { editContact: contact }
    });
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* Navigation bar always visible */}
      <Navbar />

      <main className="main-content">

        {loading ? (
          <div className="loading">Loading contacts...</div>
        ) : (
          <Routes>
            <Route
              path="/"
              element={<Dashboard contacts={contacts} />}
            />

            <Route
              path="/contacts"
              element={
                <AllContacts
                  contacts={contacts}
                  onAdd={handleAdd}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                  onFavourite={handleFavourite}
                />
              }
            />

            <Route
              path="/favourites"
              element={
                <Favourites
                  contacts={contacts}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onFavourite={handleFavourite}
                />
              }
            />

            <Route
              path="/birthdays"
              element={<Birthdays contacts={contacts} />}
            />

            <Route
              path="/categories"
              element={
                <Categories
                  contacts={contacts}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onFavourite={handleFavourite}
                />
              }
            />

            <Route
              path="/settings"
              element={
                <Settings
                  darkMode={darkMode}
                  setDarkMode={setDarkMode}
                  contacts={contacts}
                  onImport={async (items) => {
                    for (const item of items) {
                      await addContact(item);
                    }
                    await loadContacts();
                  }}
                />
              }
            />

            <Route
              path="/contacts/:id"
              element={
                <ContactDetails
                  contacts={contacts}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  onFavourite={handleFavourite}
                />
              }
            />

            <Route
              path="*"
              element={
                <div className="panel">
                  <h2>404 - Page Not Found</h2>
                  <button onClick={() => navigate("/")}>
                    Go to Dashboard
                  </button>
                </div>
              }
            />
          </Routes>
        )}

      </main>

      <footer className="app-footer">
        Contact Management System | React + Node.js + MongoDB
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
