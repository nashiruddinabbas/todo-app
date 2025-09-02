import React, { useState } from "react";

const UserList = () => {
  // User data state
  const [users, setUsers] = useState([
    { name: "Nashir Uddin Abbas", email: "nashir@gmail.com", age: 25 ,Address: "Sirajganj" },
    { name: "Jane Smith", email: "janesmith@yahoo.com", age: 30 ,Address: "U.K"},
    { name: "Michael Brown", email: "michaelb@bing.com", age: 35,Address: "USA" },
    { name: "Shakib", email: "sakib@facebook.com", age: 39 ,Address: "Dhaka"},
    { name: "Rasel", email: "rasel@facebook.com", age: 29,Address: "Bogura" },
  ]);

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>User List</h1>
      <table style={{ width: "80%", margin: "20px auto", border: "1px solid #ccc", borderRadius: "10px" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.age}</td>
              <td>{user.Address}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
