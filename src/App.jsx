import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Publications from './components/Publications';
import Experience from './components/Experience';
import Footer from './components/Footer';
import './App.css';
import "./css/Typography.css";
import News from "./components/News.jsx";
import Projects from "./components/Projects.jsx";
import DailyPapers from "./components/DailyPapers.jsx";
import { newsItems, publications, experiences, projects } from './siteConfig';
import recommendations from '../config/paper-recommendations.json';
import { isDailyPapersVisible } from './utils/sectionVisibility';
import AcademicBackground from "./components/AcademicBackground.jsx";

function App() {
    return (
        <div className="App">
            <Header />
            <div className="main-layout">
                <div className="left-hero">
                    <Hero />
                </div>
                <main className="right-content">
                    <div className="content-shell">
                        <About />
                        {newsItems.length > 0 && <News />}
                        {publications.length > 0 && <Publications />}
                        {experiences.length > 0 && <Experience />}
                        <AcademicBackground />
                        {projects.length > 0 && <Projects />}
                        {isDailyPapersVisible(recommendations) && <DailyPapers />}
                    </div>
                </main>
            </div>
            <Footer />
        </div>
    );
}

export default App;
