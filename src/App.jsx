import { useState } from 'react';
import heartsBg from "./assets/bg.jpg";
import "./App.css";

function App() {

  const [accepted, setAccepted] = useState(false);
  const [yesSize, setYesSize] = useState(1);
  const [noSize, setNoSize] = useState(1);

  const handleSizeButtons = () => {
    setYesSize((prev) => prev + 0.2);
    setNoSize((prev) => (prev > 0.4 ? prev - 0.1 : prev));
  };

  if (accepted) {
    return (
      <div className="container"
      style={{ backgroundImage: `url(${heartsBg})` }}>
        <h1 className='title'>Eeeeeeee!</h1>
        <img
          src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif"
          alt="amor"
          className="image"
        />
      </div>
    );
  }

  return (
    <div className="container"
    style={{ backgroundImage: `url(${heartsBg})` }}>
      <h1 className='title'>¿Quiere ser mi San Valentín?</h1>

      <img
        src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
        alt="cute"
        className="image"
      />

      <div className="button-group">
        <button
          onClick={() => setAccepted(true)}
          className="yes-btn"
          style={{
            transform: `scale(${yesSize})`,
          }}
        >
          Chi
        </button>

        <button
          onClick={handleSizeButtons}
          className="no-btn"
          style={{
            transform: `scale(${noSize})`,
          }}
        >
          Nop
        </button>
      </div>
    </div>
  );
}

export default App
