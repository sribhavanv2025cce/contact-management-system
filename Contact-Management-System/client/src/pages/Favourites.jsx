
import ContactCard from "../components/ContactCard.jsx";

function Favourites({ contacts, onEdit, onDelete, onFavourite }) {
  const favourites = contacts.filter((contact) => contact.favourite);

  return (
    <div>
      <div className="page-heading">
        <h1>⭐ Favourite Contacts</h1>
        <p>Your most important contacts.</p>
      </div>

      <div className="contact-grid">
        {favourites.map((contact) => (
          <ContactCard
            key={contact._id}
            contact={contact}
            onEdit={onEdit}
            onDelete={onDelete}
            onFavourite={onFavourite}
          />
        ))}
      </div>

      {favourites.length === 0 && (
        <div className="empty-state">
          No favourites yet. Mark a contact with ⭐ to add it here.
        </div>
      )}
    </div>
  );
}

export default Favourites;
