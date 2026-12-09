
import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

import ContactCard from "../components/ContactCard.jsx";
import ContactForm from "../components/ContactForm.jsx";

function AllContacts({
  contacts,
  onAdd,
  onUpdate,
  onDelete,
  onFavourite
}) {
  // State variables
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editContact, setEditContact] = useState(null);

  // Get navigation information
  const location = useLocation();

  // Automatically open edit form when coming from another page
  useEffect(() => {
    if (location.state?.editContact) {
      setEditContact(location.state.editContact);
      setShowForm(true);

      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // Number of contacts displayed per page
  const pageSize = 6;

  // Search, filter and sort contacts
  const filteredContacts = useMemo(() => {
    let result = contacts.filter((contact) => {
      const text = search.toLowerCase();

      const matchesSearch =
        (contact.name || "").toLowerCase().includes(text) ||
        (contact.email || "").toLowerCase().includes(text) ||
        (contact.phone || "").toLowerCase().includes(text);

      const matchesCategory =
        category === "All" ||
        (contact.category || "Personal") === category;

      return matchesSearch && matchesCategory;
    });

    // Sorting
    if (sort === "name") {
      result.sort((a, b) =>
        a.name.localeCompare(b.name)
      );
    } else if (sort === "oldest") {
      result.sort(
        (a, b) =>
          new Date(a.createdAt || 0) -
          new Date(b.createdAt || 0)
      );
    } else {
      result.sort(
        (a, b) =>
          new Date(b.createdAt || 0) -
          new Date(a.createdAt || 0)
      );
    }

    return result;
  }, [contacts, search, category, sort]);

  // Pagination
  const totalPages = Math.max(
    1,
    Math.ceil(filteredContacts.length / pageSize)
  );

  const currentPage = Math.min(page, totalPages);

  const displayedContacts = filteredContacts.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Add or update contact
  const saveContact = async (data) => {
    try {
      if (editContact) {
        await onUpdate(editContact._id, data);
        alert("Contact updated successfully!");
      } else {
        await onAdd(data);
        alert("Contact added successfully!");
      }

      setShowForm(false);
      setEditContact(null);
    } catch (error) {
      console.log("Save contact error:", error);
      alert("Unable to save contact.");
    }
  };

  return (
    <div>
      {/* Page heading */}
      <div className="page-heading page-heading-row">
        <div>
          <h1>All Contacts</h1>
          <p>Manage your complete contact list.</p>
        </div>

        <button
          onClick={() => {
            setEditContact(null);
            setShowForm(!showForm);
          }}
        >
          + Add Contact
        </button>
      </div>

      {/* Contact form */}
      {showForm && (
        <ContactForm
          initialContact={editContact}
          onSubmit={saveContact}
          onCancel={() => {
            setShowForm(false);
            setEditContact(null);
          }}
        />
      )}

      {/* Search and filters */}
      <div className="filter-panel">
        <input
          type="text"
          placeholder="Search name, email or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
        >
          <option value="All">All Categories</option>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Family">Family</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="name">Name A-Z</option>
        </select>
      </div>

      {/* Contact count */}
      <p className="result-count">
        Showing {filteredContacts.length} contacts
      </p>

      {/* Contact cards */}
      <div className="contact-grid">
        {displayedContacts.map((contact) => (
          <ContactCard
            key={contact._id}
            contact={contact}
            onEdit={(selected) => {
              setEditContact(selected);
              setShowForm(true);

              window.scrollTo({
                top: 0,
                behavior: "smooth"
              });
            }}
            onDelete={onDelete}
            onFavourite={onFavourite}
          />
        ))}
      </div>

      {/* Empty message */}
      {displayedContacts.length === 0 && (
        <div className="empty-state">
          No matching contacts found.
        </div>
      )}

      {/* Pagination buttons */}
      {filteredContacts.length > 0 && (
        <div className="pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setPage(currentPage - 1)}
          >
            Previous
          </button>

          <span>
            Page {currentPage} of {totalPages}
          </span>

          <button
            disabled={currentPage === totalPages}
            onClick={() => setPage(currentPage + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default AllContacts;
