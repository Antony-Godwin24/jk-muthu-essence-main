import { Hero } from "@/components/Hero/Hero.jsx";
import { About} from "@/components/About/About.jsx";
import { BusinessSection } from "@/components/BusinessSection/BusinessSection.jsx";
import { CommunitySection } from "@/components/CommunitySection/CommunitySection.jsx";
import { Contact } from "@/components/Contact/Contact.jsx";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <BusinessSection />
      <CommunitySection />
      <Contact />
    </div>
  );
};

export default Index;
