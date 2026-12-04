import { useState } from "react";
import { Mail, Phone, Star, Pencil, Trash2, MoreHorizontal } from "lucide-react";

const colors = ["#e8eaff", "#e2f5ee", "#fff0df", "#fce8ef", "#e4f2fa"];

function ContactCard({ contact, index, onEdit, onDelete, onFavourite }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const initials = contact.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

  return (
    <article className="contact-card">
      <div className="card-top">
        <div className="contact-avatar" style={{ background: colors[index % colors.length] }}>
          {initials || "?"}
        </div>
        <div className="card-actions">
          <button className={`star-button ${contact.favourite ? "is-favourite" : ""}`}
            onClick={() => onFavourite(contact)} title="Toggle favourite">
            <Star size={18} fill={contact.favourite ? "currentColor" : "none"} />
          </button>
          <div className="menu-wrap">
            <button className="icon-button small" onClick={() => setMenuOpen(!menuOpen)} aria-label="More options">
              <MoreHorizontal size={19} />
            </button>
            {menuOpen && (
              <div className="action-menu">
                <button onClick={() => { setMenuOpen(false); onEdit(contact); }}><Pencil size={14} /> Edit</button>
                <button className="delete-option" onClick={() => { setMenuOpen(false); onDelete(contact); }}><Trash2 size={14} /> Delete</button>
              </div>
            )}
          </div>
        </div>
      </div>

      <h3>{contact.name}</h3>
      <span className={`category-tag ${contact.category.toLowerCase()}`}>{contact.category}</span>
      <div className="contact-info">
        <p><Mail size={15} /> <span>{contact.email || "No email added"}</span></p>
        <p><Phone size={15} /> <span>{contact.phone}</span></p>
      </div>
      {contact.notes && <p className="contact-notes">{contact.notes}</p>}
    </article>
  );
}

export default ContactCard;
