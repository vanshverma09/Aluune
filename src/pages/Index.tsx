import { SEOHead } from '@/components/SEOHead';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { NewHeroSection } from '@/components/sections/NewHeroSection';
import { BestSellersSection } from '@/components/sections/BestSellersSection';
import { FeaturedSection } from '@/components/sections/FeaturedSection';
import { CommunitySection } from '@/components/sections/CommunitySection';
import { RewardsSection } from '@/components/sections/RewardsSection';
import { ShareStorySection } from '@/components/sections/ShareStorySection';
import { IngredientsSection } from '@/components/sections/IngredientsSection';
import { InstagramSection } from '@/components/sections/InstagramSection';

const Index = () => {
  return (
    <div className="min-h-screen">
      <SEOHead
        title="aluune - The Heritage of Beauty"
        description="Premium suncare rooted in heritage and science for radiant, protected skin. Discover lightweight, nurturing formulas that protect your skin with care."
        keywords="sunscreen, heritage skincare, SPF 50, suncare, skin protection, aluune, velvet sun shield"
      />
      <AnnouncementBar />
      <div className="relative">
        <Header variant="overlay" />
        <NewHeroSection />
      </div>

      <main>
        <BestSellersSection />
        <FeaturedSection />
        <CommunitySection />
         <RewardsSection /> 
        <ShareStorySection />
        <IngredientsSection />
        <InstagramSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;