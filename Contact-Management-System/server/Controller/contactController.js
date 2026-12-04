import Contact from "../model/Contact.js";

// GET /api/contacts
export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    res.status(500).json({ message: "Could not get contacts", error: error.message });
  }
};

// GET /api/contacts/:id
export const getContactById = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json(contact);
  } catch (error) {
    res.status(400).json({ message: "Invalid contact ID" });
  }
};

// POST /api/contacts
export const addContact = async (req, res) => {
  try {
    const { name, email, phone, category, notes } = req.body;

    if (!name?.trim() || !phone?.trim()) {
      return res.status(400).json({ message: "Name and phone are required" });
    }

    const newContact = await Contact.create({
      name, email, phone, category, notes
    });

    res.status(201).json(newContact);
  } catch (error) {
    res.status(400).json({ message: "Could not add contact", error: error.message });
  }
};

// PUT /api/contacts/:id
export const updateContact = async (req, res) => {
  try {
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json(updatedContact);
  } catch (error) {
    res.status(400).json({ message: "Could not update contact", error: error.message });
  }
};

// DELETE /api/contacts/:id
export const deleteContact = async (req, res) => {
  try {
    const deletedContact = await Contact.findByIdAndDelete(req.params.id);

    if (!deletedContact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.status(200).json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid contact ID" });
  }
};
