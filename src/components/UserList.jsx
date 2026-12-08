import ContactCard from './ContactCard';

function UserList({ users }) {
  return (
    <div className="user-list">
      <h2>My Contacts</h2>

      <div className="contacts-container">
        {users.map((user, index) => (
          <ContactCard key={index} user={user} />
        ))}
      </div>
    </div>
  );
}

export default UserList;
