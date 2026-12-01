import React from "react";

function App() {
    const playmusic = () => {
        const audio = new Audio("audio.mp3");
        audio.volume = 0.25; // Imposta il volume a 25%

        audio.play();
    }

    return (
        <div>
            <button onClick={playmusic}>Play Music</button>
        </div>
    );
}

export default App;

import AuthPage from './src/logi';

function App() {
  return <AuthPage />;
}

export default App;

