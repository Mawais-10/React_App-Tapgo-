import Herosection from "./hero section/Hero-section";
import Fourwithtext from "./Fourwithtext/Fourwithtext";
import Textwithimgs from "./Fourwithtext/Textwithimgs";

import Navbar from "./navigation/Navbar";
import Heading from "./Fourwithtext/Heading";
import Slider from "./Fourwithtext/Slider";
import Twowaytext from "./Fourwithtext/Twowaytext";
import Redtext from "./Fourwithtext/Redtext";
import Foodapp from "./Fourwithtext/Foodapp";
import Fasseesion from "./Fourwithtext/Fasseesion";
import Form from "./Fourwithtext/Form";
import Footer from "./Fourwithtext/Footer";
import MobileNavbar from "./navigation/Navformobile";
import { LanguageProvider } from "./navigation/LanguageContext";

function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <MobileNavbar />
      <Herosection />
      <Fourwithtext />
      <Heading />
      <Slider />
      <Twowaytext />
      <Redtext />
      <Textwithimgs />
      <Foodapp />
      <Fasseesion />
      <Form />
      <Footer />
    </LanguageProvider>
  );
}

export default App;
