import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import './App.css';

import { createContext, useState } from "react";
import { Provider } from "react-redux";
import { store } from "./store"; 
import Header from './Components/Blog/Header';
import Routing from './Components/Blog/Routing';
import Footer from './Components/Blog/Footer';

export const LoginData = createContext();

function App() {
  const [login, setLogin] = useState(false);

  return (
    <Provider store={store}>
      <LoginData.Provider value={[login, setLogin]}>
        <main className="container-fluid p-0">
          <Header />
          <Routing />
          <Footer />
        </main>
      </LoginData.Provider>
    </Provider>
  );
}

export default App;
