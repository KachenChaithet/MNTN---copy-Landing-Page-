// App.js
import Hero from './components/Hero';
import TitleOne from './components/TitleOne';
import './index.css'

function App() {
  return (
    <>
      <Hero />
      <div className="relative">
        <TitleOne />
      </div>
    </>
  );
}

export default App;
