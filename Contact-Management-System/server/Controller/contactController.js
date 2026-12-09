
import Contact from "../model/Contact.js";

// GET all contacts
export const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({
            message: "Error loading contacts",
            error: error.message
        });
    }
};

// GET contact by ID
export const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        if (!contact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json(contact);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching contact",
            error: error.message
        });
    }
};

// ADD contact
export const addContact = async (req, res) => {
    try {
        const { name, email, phone, category, favourite, birthday, notes } = req.body;

        if (!name || !phone) {
            return res.status(400).json({
                message: "Name and phone are required"
            });
        }

        const newContact = await Contact.create({
            name,
            email,
            phone,
            category,
            favourite,
            birthday: birthday || null,
            notes
        });

        res.status(201).json({
            message: "Contact added successfully",
            contact: newContact
        });
    } catch (error) {
        res.status(500).json({
            message: "Error adding contact",
            error: error.message
        });
    }
};

// UPDATE contact
export const updateContact = async (req, res) => {
    try {
        const updatedContact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedContact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact updated successfully",
            contact: updatedContact
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating contact",
            error: error.message
        });
    }
};

// DELETE contact
export const deleteContact = async (req, res) => {
    try {
        const deletedContact = await Contact.findByIdAndDelete(req.params.id);

        if (!deletedContact) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.status(200).json({
            message: "Contact deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting contact",
            error: error.message
        });
    }
};
