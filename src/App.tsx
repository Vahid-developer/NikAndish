import Header from "./components/layout/Header";
import HeroSection from "./sections/HeroSection";
import CoursesSection from "./sections/CoursesSection";

function App() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <CoursesSection />
      </main>
    </>
  );
}

export default App;
