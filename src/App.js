import { useState } from "react";
import "./App.css";

function App() {
  const [showCards, setShowCards] = useState(false);

  const players = [
    {
      id: 1,
      name: "Player 1",
      img: "https://i.pinimg.com/1200x/75/8c/e4/758ce4fbaf41cd1f531744ba16cac3cb.jpg",
    },
    {
      id: 2,
      name: "Player 2",
      img: "https://i.pinimg.com/736x/4f/9b/25/4f9b255ea3dd0e42f473a8df11ac4638.jpg",
    },
    {
      id: 3,
      name: "Player 3",
      img: "https://i.pinimg.com/736x/7d/fd/62/7dfd629e7f2e7229c945e89b656852b0.jpg",
    },
  ];

  const toggleCards = () => {
    setShowCards((prev) => !prev);
  };

  return (
    <div className="app">
      <h1>Players Cards</h1>

      <button onClick={toggleCards}>
        {showCards ? "Hide Cards" : "Show Cards"}
      </button>

      <div className="cards">
        {showCards &&
          players.map((player) => (
            <div key={player.id} className="card">
              <h3>{player.name}</h3>
              <img src={player.img} alt={player.name} />
            </div>
          ))}
      </div>
    </div>
  );
}

export default App;