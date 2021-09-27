
import './style.css';
import Header from './components/header';
import Footer from './components/footer';
import Home from './components/home';
import Register from './components/register';
import SignIn from './components/sign-in';

function App() {
  return (
    <div className="main">
      <div className="center">
        <Header />
        <Home/>
        <Footer />
      </div>
    </div>
  );
}

export default App;
