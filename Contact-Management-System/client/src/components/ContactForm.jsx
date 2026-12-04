import { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  category: "Personal",
  notes: ""
};

function ContactForm({ selectedContact, onSave, onClose }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (selectedContact) {
      setForm({
        name: selectedContact.name || "",
        email: selectedContact.email || "",
        phone: selectedContact.phone || "",
        category: selectedContact.category || "Personal",
        notes: selectedContact.notes || ""
      });
    } else {
      setForm(emptyForm);
    }
    setError("");
  }, [selectedContact]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.phone.trim()) {
      setError("Please enter the contact name and phone number.");
      return;
    }

    try {
      await onSave(form);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save contact.");
    }
  };

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="form-modal">
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{selectedContact ? "UPDATE DETAILS" : "NEW ENTRY"}</p>
            <h2>{selectedContact ? "Edit contact" : "Add a contact"}</h2>
          </div>
          <button className="icon-button" type="button" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Full name <span>*</span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Alex Johnson" />
          </label>
          <div className="form-grid">
            <label>Email address
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="alex@email.com" />
            </label>
            <label>Phone number <span>*</span>
              <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
            </label>
          </div>
          <label>Category
            <select name="category" value={form.category} onChange={handleChange}>
              <option>Personal</option>
              <option>Work</option>
              <option>Family</option>
              <option>Other</option>
            </select>
          </label>
          <label>Notes
            <textarea name="notes" value={form.notes} onChange={handleChange} rows="3" placeholder="Add a short note..." />
          </label>
          {error && <p className="form-error">{error}</p>}
          <div className="form-actions">
            <button className="button button-light" type="button" onClick={onClose}>Cancel</button>
            <button className="button button-primary" type="submit">
              {selectedContact ? "Save changes" : "Save contact"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default ContactForm;
