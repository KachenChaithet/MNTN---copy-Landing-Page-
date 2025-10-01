// App.js
import { useRef } from 'react';
import Footer from './components/Footer';
import Hero from './components/Hero';
import TitleOne from './components/TitleOne';
import './index.css'

function App() {

  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);
  const scrollTo = (ref, offset = 0) => {
    if (ref.current) {
      const top = ref.current.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: top + offset, // offset บวก/ลบ เพื่อเลื่อนน้อยลงหรือมากขึ้น
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <div className="">
        <Hero
          scrollToSection1={() => scrollTo(section1Ref, -120)}
          scrollToSection2={() => scrollTo(section2Ref, -120)}
          scrollToSection3={() => scrollTo(section3Ref, -120)}
        />
        <div className="relative" >
          <TitleOne
            section1Ref={section1Ref}
            section2Ref={section2Ref}
            section3Ref={section3Ref}
          />
        </div>
        <Footer />
      </div >
    </>
  );
}

export default App;
