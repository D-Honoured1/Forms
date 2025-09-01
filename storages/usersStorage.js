// storages/usersStorage.js
// This class lets us simulate interacting with a database.
class UsersStorage {
  constructor() {
    this.storage = {};
    this.id = 0;
  }

  // Add a user with extended details
  addUser({ firstName, lastName, email, age, bio }) {
    const id = this.id;
    this.storage[id] = { id, firstName, lastName, email, age, bio };
    this.id++;
  }

  // Return all users as an array
  getUsers() {
    return Object.values(this.storage);
  }

  // Return a specific user by id
  getUser(id) {
    return this.storage[id];
  }

  // Replace the user with new details (id is preserved)
  updateUser(id, { firstName, lastName, email, age, bio }) {
    this.storage[id] = { id, firstName, lastName, email, age, bio };
  }

  // Delete a user by id
  deleteUser(id) {
    delete this.storage[id];
  }

  // New: Search for users by partial name or email
  searchUsers({ name, email }) {
    return this.getUsers().filter(user => {
      let match = true;
      if (name) {
        const fullName = `${user.firstName} ${user.lastName}`.toLowerCase();
        match = match && fullName.includes(name.toLowerCase());
      }
      if (email) {
        match = match && user.email.toLowerCase().includes(email.toLowerCase());
      }
      return match;
    });
  }
}

// Rather than exporting the class, we can export an instance of the class by instantiating it.
// This ensures only one instance of this class can exist, also known as the "singleton" pattern.
module.exports = new UsersStorage();
