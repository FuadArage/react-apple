// import "./App.css";
import "../src/assets/css/bootstrap.css";
import "../src/assets/css/styles.css";

import Header from "./Components/Header/Header";
import Alert from "../src/Components/Alert/Alert";
import FirstSection from "./Components/FirstSection/FirstSection";
import SecondSection from "./Components/SecondSection/SecondSection";
import ThirdSection from "./Components/ThirdSection/ThirdSection";
import FourthSection from "./Components/FourthSection/FourthSection";
import FifthSection from "./Components/FifthSection/FifthSection";
import SixtenSection from "./Components/SixtenSection/SixtenSection";
import Footer from "./Components/Footer/Footer";
function App() {
  return (
    <>
      <Header />
      <Alert />
      <FirstSection />
      <SecondSection />
      <ThirdSection />
      <FourthSection />
      <FifthSection />
      <SixtenSection />
      <Footer />
    </>
  );
}

export default App;
