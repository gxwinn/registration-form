import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import RegisterForm from "./components/RegisterForm";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Регистрация</h1>
      <RegisterForm />
      <ToastContainer />
    </div>
  );
}

export default App;
