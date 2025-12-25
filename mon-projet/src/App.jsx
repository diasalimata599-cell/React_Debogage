
//COLLE exactement ce code (version buggée volontairement) :
import { useEffect, useState } from "react";

function UserCard({ name, role, likes }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, marginBottom: 12 }}>
      <h2>{name}</h2>
      <p>Rôle: {(role ?? "Non défini").toUpperCase()}</p>
      <p>Likes: {likes}</p>
    </div>
  );
}

function Counter({ initialValue = 0 }) {
  const [count, setCount] = useState(initialValue);

  return (
    <div>
      <p>Compteur: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  );
}

function SearchBar({ value, onChange }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12 }}>
      <label>Recherche:</label>{" "}
      <input value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState({
    name: "Awa Ndiaye",
    role: "Formatrice",
    likes: 0,
  });

  const [query, setQuery] = useState("");

  useEffect(() => {
    console.log("Recherche:", query);
  }, [query]);
  const addLike = () => {
  console.log("CLICK LIKE");
  setUser((prev) => ({ ...prev, likes: prev.likes + 1 }));
};

  return (
    <div style={{ padding: 16, fontFamily: "Arial" }}>
<h1 style={{ userSelect: "none" }}>Debug React App</h1>
      <p>Likes (debug): {user.likes}</p>

      <UserCard name={user.name} role={user.role} likes={user.likes} />
      <Counter initialValue={2} />
      <SearchBar value={query} onChange={setQuery} />

      <button
  onClick={addLike}
  style={{
    marginTop: 12,
    padding: "12px 18px",
    cursor: "pointer",
    position: "relative",
    zIndex: 10
  }}
>
  + J'aime
</button>
    </div>
  );
}
