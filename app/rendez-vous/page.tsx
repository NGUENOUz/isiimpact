import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import HeroSection from "@/app/components/HeroSection";
import BookingWizard from "@/app/components/BookingWizard";
import HelpBanner from "@/app/components/HelpBanner";

export default function AppointmentPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <BookingWizard />
        <HelpBanner />
      </main>
      <Footer />
    </div>
  );
}
