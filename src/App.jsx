import "./App.css";
import Sidebar from "./components/sidebar.comp.jsx";
import Header from "./components/header.comp.jsx";
import Herocard from "./components/maincard.comp.jsx";

function App() {
  return (
    <div className="app">
      <div className="navside">
        <Sidebar />
      </div>

      <div className="hero">
        <Header />
        <Herocard />
       
      </div>
      
    </div>
    
  );
}

export default App;