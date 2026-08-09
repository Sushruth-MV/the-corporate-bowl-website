import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { LogoReveal } from "./components/sections/LogoReveal";
import { Hero } from "./components/sections/Hero";
import { Story } from "./components/sections/Story";
import { Services } from "./components/sections/Services";
import { Gifting } from "./components/sections/Gifting";
import { Hygiene } from "./components/sections/Hygiene";
import { Contact } from "./components/sections/Contact";

/**
 * App
 * ----
 * Top-level composition of the single-page site. Section order here
 * matches the nav links in data/content.ts — keep them in sync if the
 * page structure changes.
 *
 * Clients (trust strip) is intentionally not rendered here — the client
 * hasn't cleared any customer names for public display yet. The
 * component and its content.clients data are left in place so it's a
 * one-line change to bring back once real logos are approved.
 */
function App() {
  return (
    <>
      <Navbar />
      <LogoReveal />
      <main>
        <Hero />
        <Story />
        <Services />
        <Gifting />
        <Hygiene />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
