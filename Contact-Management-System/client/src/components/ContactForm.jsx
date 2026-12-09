
import { useEffect, useState } from "react";

function ContactForm({ initialContact, onSubmit, onCancel }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("Personal");
  const [birthday, setBirthday] = useState("");
  const [notes, setNotes] = useState("");
  const [favourite, setFavourite] = useState(false);

  useEffect(() => {
    if (initialContact) {
      setName(initialContact.name || "");
      setEmail(initialContact.email || "");
      setPhone(initialContact.phone || "");
      setCategory(initialContact.category || "Personal");
      setBirthday(
        initialContact.birthday
          ? new Date(initialContact.birthday).toISOString().slice(0, 10)
          : ""
      );
      setNotes(initialContact.notes || "");
      setFavourite(initialContact.favourite || false);
    }
  }, [initialContact]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim()) {
      alert("Name and phone are required");
      return;
    }

    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      category,
      birthday: birthday || null,
      notes: notes.trim(),
      favourite
    });
  };

  return (
    <div className="form-box">
      <h2>{initialContact ? "Edit Contact" : "Add New Contact"}</h2>

      <form onSubmit={handleSubmit}>
        <label>Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter name"
          required
        />

        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        <label>Phone *</label>
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter phone number"
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Personal</option>
          <option>Work</option>
          <option>Family</option>
          <option>Other</option>
        </select>

        <label>Birthday</label>
        <input
          type="date"
          value={birthday}
          onChange={(e) => setBirthday(e.target.value)}
        />

        <label>Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Additional information"
        />

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={favourite}
            onChange={(e) => setFavourite(e.target.checked)}
          />
          Mark as favourite
        </label>

        <button type="submit">
          {initialContact ? "Update Contact" : "Add Contact"}
        </button>

        {onCancel && (
          <button type="button" className="cancel-button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </form>
    </div>
  );
}

export default ContactForm;
