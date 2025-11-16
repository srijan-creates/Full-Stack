import { Route, Routes } from "react-router-dom";
import "./App.css";
import AuthForm from "./pages/auth/AuthForm";
import HomePage from "./pages/HomePage/HomePage";
import Navbar from "./components/Navbar/Navbar";
import AddBlog from "./pages/AddBlog/AddBlog";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Navbar />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/add-blog" element={<AddBlog/>}/> 
        <Route path="/signup" element={<AuthForm type={"signup"} />} />
        <Route path="/signin" element={<AuthForm type={"signin"} />} />
      </Route>
    </Routes>
  );
}

export default App;