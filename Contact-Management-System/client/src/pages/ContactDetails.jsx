
import { Link, useParams } from "react-router-dom";

function ContactDetails({ contacts, onEdit, onDelete, onFavourite }) {
  const { id } = useParams();

  const contact = contacts.find((c) => c._id === id);

  if (!contact) {
    return (
      <div className="panel">
        <h2>Contact not found</h2>
        <Link to="/contacts">Back to Contacts</Link>
      </div>
    );
  }

  return (
    <div>
      <div className="page-heading">
        <h1>Contact Profile</h1>
        <p>Complete information about this contact.</p>
      </div>

      <div className="profile-card">
        <div className="profile-avatar">
          {contact.name.charAt(0).toUpperCase()}
        </div>

        <h2>{contact.name}</h2>

        <span className="category-tag">
          {contact.category || "Personal"}
        </span>

        <div className="profile-info">
          <p><strong>Email:</strong> {contact.email || "Not provided"}</p>
          <p><strong>Phone:</strong> {contact.phone}</p>
          <p><strong>Category:</strong> {contact.category || "Personal"}</p>
          <p>
            <strong>Birthday:</strong>{" "}
            {contact.birthday
              ? new Date(contact.birthday).toLocaleDateString()
              : "Not provided"}
          </p>
          <p><strong>Notes:</strong> {contact.notes || "No notes"}</p>
          <p>
            <strong>Favourite:</strong>{" "}
            {contact.favourite ? "Yes ⭐" : "No"}
          </p>
        </div>

        <div className="card-actions">
          <button onClick={() => onEdit(contact)}>Edit Contact</button>

          <button onClick={() => onFavourite(contact)}>
            {contact.favourite ? "Remove Favourite" : "Add Favourite"}
          </button>

          <button
            className="delete-button"
            onClick={() => onDelete(contact._id)}
          >
            Delete Contact
          </button>
        </div>

        <Link to="/contacts" className="text-link">
          ← Back to All Contacts
        </Link>
      </div>
    </div>
  );
}

export default ContactDetails;
