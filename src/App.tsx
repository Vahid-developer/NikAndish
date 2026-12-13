import ArticlesSection from "./sections/ArticlesSection";
import Header from "./components/layout/Header";
import HeroSection from "./sections/HeroSection";
import CoursesSection from "./sections/CoursesSection";
import InstructorsSection from "./sections/InstructorsSection";
import StudentReviewsSection from "./sections/StudentReviewsSection";
import Footer from "./sections/Footer";

function App() {
  return (
    <>
      <Header />

      <main>
        <HeroSection />
        <CoursesSection />
        <InstructorsSection />
        <ArticlesSection />
        <StudentReviewsSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
