import { Routes, Route } from "react-router-dom";

import SpotList from "./components/SpotList";
import { ParkingProvider } from "./context/ParkingContext";
import "./App.css";

function App() {
  return (
    <ParkingProvider>
      <main className="app-shell">
        <header className="app-header">
          <div>
            <p className="eyebrow">Operations</p>
            <h1>Parking Management</h1>
          </div>
        </header>
        <Routes>
          <Route path="/" element={<SpotList />} />
        </Routes>
      </main>
    </ParkingProvider>
  );
}

export default App;
