
import { useState } from "react";
import ContactCard from "../components/ContactCard.jsx";

function Categories({ contacts, onEdit, onDelete, onFavourite }) {
  const [selectedCategory, setSelectedCategory] = useState("Personal");

  const categories = ["Personal", "Work", "Family", "Other"];

  const categoryContacts = contacts.filter(
    (contact) => (contact.category || "Personal") === selectedCategory
  );

  return (
    <div>
      <div className="page-heading">
        <h1>Contact Categories</h1>
        <p>Organize your contacts by category.</p>
      </div>

      <div className="category-tabs">
        {categories.map((category) => (
          <button
            key={category}
            className={
              selectedCategory === category
                ? "category-tab selected"
                : "category-tab"
            }
            onClick={() => setSelectedCategory(category)}
          >
            {category} (
            {contacts.filter(
              (c) => (c.category || "Personal") === category
            ).length}
            )
          </button>
        ))}
      </div>

      <h2>{selectedCategory} Contacts</h2>

      <div className="contact-grid">
        {categoryContacts.map((contact) => (
          <ContactCard
            key={contact._id}
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
            onFavourite={onFavourite}
          />
        ))}
      </div>

      {categoryContacts.length === 0 && (
        <div className="empty-state">
          No contacts in this category.
        </div>
      )}
    </div>
  );
}

export default Categories;
