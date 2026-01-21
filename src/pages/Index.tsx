import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import FeaturedCollections from '@/components/sections/FeaturedCollections';
import TrustSection from '@/components/sections/TrustSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import NewsletterSection from '@/components/sections/NewsletterSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <FeaturedCollections />
        <TrustSection />
        <AchievementsSection />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
