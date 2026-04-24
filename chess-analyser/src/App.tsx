import { BrowserRouter } from "react-router-dom";

import { MessagesProvider } from "./context/MessagesProvider";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import AppRouter from "./router/AppRouter";

export default function App() {
  return (
    <BrowserRouter>
      <MessagesProvider>
        <div className="d-flex flex-column min-vh-100">
          <Header />

          <main className="flex-grow-1">
            <AppRouter />
          </main>

          <Footer />
        </div>
      </MessagesProvider>  
    </BrowserRouter>
  );
}
