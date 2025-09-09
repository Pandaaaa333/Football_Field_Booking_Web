import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginScreen from "./screens/LoginScreen.jsx";
import RegisterScreen from "./screens/RegisterScreen.jsx";
import HomeScreen from "./screens/HomeScreen.jsx";
import FieldsListScreen from "./screens/FieldsListScreen.jsx";

import FieldDetails from "./component/FieldDetails";

export default function App() {
  return (
    <Router>
      <div className="font-sans antialiased bg-gray-100 min-h-screen">
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomeScreen />} />
            <Route path="/login" element={<LoginScreen />} />
            <Route path="/register" element={<RegisterScreen />} />
            <Route path="/fields-list" element={<FieldsListScreen />} />
            <Route path="/Complexes" element={<FieldDetails />} />
          </Routes>
        </main>

      </div>
    </Router>
  );
}


