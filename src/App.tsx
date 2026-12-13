import { LanguageProvider } from "@/lib/i18n";
import { Router, useRouter } from "@/lib/router";
import { Nav } from "@/components/Nav";
import { Home } from "@/components/Home";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Education } from "@/components/Education";
import { Achievements } from "@/components/Achievements";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import "./index.css";

function Routes() {
  const { path } = useRouter();

  switch (path) {
    case "/experience":
      return <Experience />;
    case "/projects":
      return <Projects />;
    case "/education":
      return <Education />;
    case "/achievements":
      return <Achievements />;
    case "/skills":
      return <Skills />;
    case "/contact":
      return <Contact />;
    default:
      return <Home />;
  }
}

export function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="h-svh flex flex-col">
          <Nav />
          <main className="flex-1 overflow-y-auto">
            <Routes />
          </main>
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
