import TopNav from "./components/TopNav";
import ProfileHeader from "./components/ProfileHeader";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import {
  About,
  Education,
  Experience,
  Featured,
  Skills,
} from "./components/Sections";

function App() {
  return (
    <div id="top" className="min-h-screen">
      <TopNav />

      <main className="mx-auto max-w-[1128px] px-4 py-5">
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          {/* Main column */}
          <div className="flex flex-col gap-4">
            <ProfileHeader />
            <About />
            <Featured />
            <Experience />
            <Education />
            <Skills />
          </div>

          {/* Right rail */}
          <div className="lg:sticky lg:top-20 lg:self-start">
            <Sidebar />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;
