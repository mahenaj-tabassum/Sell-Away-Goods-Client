import AssistantButton from "@/components/AI/AssistantButton";
import Footer from "@/components/Shared/Footer";
import Navbar from "@/components/Shared/Navbar";
import WishlistProvider from "@/components/Shared/WishlistProvider";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <WishlistProvider>
      <Navbar />
      {/* navbar is fixed and 72px (h-18) tall */}
      <main className="pt-18">{children}</main>
      <Footer />
      <AssistantButton />
    </WishlistProvider>
  );
};

export default PublicLayout;
