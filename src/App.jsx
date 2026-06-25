import { useState, useEffect } from "react";

function App() {
  const [utilisateurs, setUtilisateurs] = useState([]);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => {
        setUtilisateurs(data);
        setChargement(false);
      });
  }, []);

  if (chargement) {
    return <h2>Chargement en cours...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Liste des utilisateurs</h1>
      {utilisateurs.map((user) => (
        <div key={user.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px", borderRadius: "8px" }}>
          <h3>{user.name}</h3>
          <p>📧 {user.email}</p>
          <p>🌍 {user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default App;