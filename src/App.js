import styles from "./App.module.css";
import Header from "./component/Header/Header";
import Landing from "./component/Landing/Landing";
import FeatureBlock from "./component/FeatureBlock/FeatureBlock";
import Footer from "./component/Footer/Footer";
import ContactUs from "./component/ContactUs/ContactUs";
import Trending from "./component/Trending/Trending";

function App() {
  return (
    <div>
      {/* Start header and land"ing */}"
      <div
        style={{
          height: "1005px",
          background: "linear-gradient(135deg, #ce9ffc 0%, #7367f0 100%)",
        }}
      >
        {/* // Start header */}
        <div>
          <Header />
        </div>
        {/* // End header // Start Landing */}
        <div>
          <Landing />
        </div>
        {/* // End Landing */}
      </div>
      {/* End header and landing */}
      {/* start Feature black */}
      <div>
        <FeatureBlock />
      </div>
      {/* End Feature black */}
      {/* Start Trending */}
      <Trending />
      {/* End Trending */}
      {/* Start Contact Us */}
      <ContactUs />
      {/* End Contact Us */}
      {/* Start footer */}
      <Footer />
      {/* End footer */}
    </div>
  );
}

export default App;
