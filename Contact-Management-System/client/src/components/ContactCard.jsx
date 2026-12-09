
import { Link } from "react-router-dom";

function ContactCard({ contact, onEdit, onDelete, onFavourite }) {
  const initial = contact.name
    ? contact.name.charAt(0).toUpperCase()
    : "?";

  return (
    <div className="modern-contact-card">
      <div className="contact-card-top">
        <div className="contact-avatar">{initial}</div>

        <button
          className="favourite-button"
          onClick={() => onFavourite(contact)}
          title="Toggle Favourite"
          type="button"
        >
          {contact.favourite ? "★" : "☆"}
        </button>
      </div>

      <div className="contact-card-info">
        <h3>{contact.name}</h3>

        <span className="contact-category">
          {contact.category || "Personal"}
        </span>

        <p>
          <span className="contact-icon">✉</span>
          {contact.email || "No email added"}
        </p>

        <p>
          <span className="contact-icon">☎</span>
          {contact.phone || "No phone number"}
        </p>
      </div>

      <div className="contact-card-actions">
        <Link
          to={`/contacts/${contact._id}`}
          className="details-button"
        >
          View Details
        </Link>

        <div className="small-action-buttons">
          <button
            className="edit-button"
            onClick={() => onEdit(contact)}
            type="button"
          >
            Edit
          </button>

          <button
            className="delete-button"
            onClick={() => onDelete(contact._id)}
            type="button"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ContactCard;
