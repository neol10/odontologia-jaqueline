import { Header } from './components/Header';
import { CinematicHero } from './components/CinematicHero';
import { ClinicSections } from './components/ClinicSections';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-svh w-full overflow-x-clip bg-[#F7F3EC] text-[#2B2B2B]">
      <Header />
      <main>
        <CinematicHero />
        <ClinicSections />
      </main>
      <Footer />
    </div>
  );
}

export default App;
