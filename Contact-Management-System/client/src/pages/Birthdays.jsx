const monthNames = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December"
];

const monthColors = [
  "month-january",
  "month-february",
  "month-march",
  "month-april",
  "month-may",
  "month-june",
  "month-july",
  "month-august",
  "month-september",
  "month-october",
  "month-november",
  "month-december"
];

function getBirthdayParts(birthday) {
  const dateText = String(birthday).split("T")[0];
  const parts = dateText.split("-");

  if (parts.length < 3) return null;

  return {
    year: Number(parts[0]),
    month: Number(parts[1]) - 1,
    day: Number(parts[2])
  };
}

function Birthdays({ contacts = [] }) {
  const birthdayContacts = contacts.filter((contact) => contact.birthday);

  const groupedBirthdays = monthNames.map((month, monthIndex) => {
    const people = birthdayContacts
      .filter((contact) => {
        const parts = getBirthdayParts(contact.birthday);
        return parts && parts.month === monthIndex;
      })
      .sort((a, b) => {
        const dateA = getBirthdayParts(a.birthday);
        const dateB = getBirthdayParts(b.birthday);
        return dateA.day - dateB.day;
      });

    return {
      month,
      monthIndex,
      people
    };
  });

  return (
    <div className="birthday-page">
      <div className="birthday-header">
        <div>
          <h1>🎂 Birthday Calendar</h1>
          <p>Celebrate the special days of your contacts.</p>
        </div>

        <div className="birthday-total">
          <span>🎉</span>
          <div>
            <strong>{birthdayContacts.length}</strong>
            <small>Saved birthdays</small>
          </div>
        </div>
      </div>

      {birthdayContacts.length === 0 ? (
        <div className="birthday-empty">
          <span>🎈</span>
          <h2>No birthdays added yet</h2>
          <p>Add a birthday while creating or editing a contact.</p>
        </div>
      ) : null}

      <div className="birthday-month-grid">
        {groupedBirthdays.map((item) => (
          <div
            className={`birthday-month-card ${monthColors[item.monthIndex]}`}
            key={item.month}
          >
            <div className="birthday-month-heading">
              <h2>{item.month}</h2>
              <span>{item.people.length}</span>
            </div>

            {item.people.length === 0 ? (
              <p className="birthday-no-person">No birthdays</p>
            ) : (
              <div className="birthday-people">
                {item.people.map((contact) => {
                  const parts = getBirthdayParts(contact.birthday);

                  return (
                    <div className="birthday-person" key={contact._id}>
                      <div className="birthday-avatar">
                        {contact.name?.charAt(0).toUpperCase()}
                      </div>

                      <div className="birthday-person-info">
                        <strong>{contact.name}</strong>
                        <small>{contact.phone}</small>
                      </div>

                      <span className="birthday-date">
                        {String(parts.day).padStart(2, "0")}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Birthdays;