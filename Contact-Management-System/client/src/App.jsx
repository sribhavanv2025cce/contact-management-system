
import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  const [contacts, setContacts] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [editId, setEditId] = useState(null);

  // GET: Display all contacts
  const getContacts = async () => {
    try {
      const res = await axios.get("/api/contacts");
      setContacts(res.data);
    } catch (error) {
      console.log(error);
      alert("Error loading contacts");
    }
  };

  useEffect(() => {
    getContacts();
  }, []);

  // POST and PUT: Add or update contact
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (name === "" || phone === "") {
      alert("Please enter name and phone");
      return;
    }

    const contact = {
      name: name,
      email: email,
      phone: phone
    };

    try {
      if (editId === null) {
        await axios.post("/api/contacts", contact);
        alert("Contact Added Successfully");
      } else {
        await axios.put("/api/contacts/" + editId, contact);
        alert("Contact Updated Successfully");
      }

      clearForm();
      getContacts();

    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  // EDIT: Get contact details
  const handleEdit = (contact) => {
    setName(contact.name);
    setEmail(contact.email || "");
    setPhone(contact.phone);
    setEditId(contact._id);
  };

  // DELETE: Remove contact
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Are you sure?");

    if (confirmDelete) {
      try {
        await axios.delete("/api/contacts/" + id);
        alert("Contact Deleted");
        getContacts();
      } catch (error) {
        console.log(error);
        alert("Delete failed");
      }
    }
  };

  // Clear form
  const clearForm = () => {
    setName("");
    setEmail("");
    setPhone("");
    setEditId(null);
  };

  return (
    <div className="container">

      <h1>Contact Management System</h1>
      <p className="subtitle">Manage Your Contacts Easily</p>

      {/* Contact Form */}
      <div className="form-box">

        <h2>{editId === null ? "Add Contact" : "Edit Contact"}</h2>

        <form onSubmit={handleSubmit}>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Phone</label>
          <input
            type="text"
            placeholder="Enter Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button type="submit">
            {editId === null ? "Add Contact" : "Update Contact"}
          </button>

          {editId !== null && (
            <button
              type="button"
              className="cancel"
              onClick={clearForm}
            >
              Cancel
            </button>
          )}

        </form>
      </div>

      {/* Contact List */}
      <div className="list-box">

        <h2>Contact List ({contacts.length})</h2>

        {contacts.length === 0 ? (
          <p>No Contacts Available</p>
        ) : (

          contacts.map((contact) => (

            <div className="contact-item" key={contact._id}>

              <div>
                <h3>{contact.name}</h3>
                <p>Email: {contact.email || "Not provided"}</p>
                <p>Phone: {contact.phone}</p>
              </div>

              <div className="actions">

                <button onClick={() => handleEdit(contact)}>
                  Edit
                </button>

                <button
                  className="delete"
                  onClick={() => handleDelete(contact._id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))
        )}

      </div>

    </div>
  );
}

export default App;
