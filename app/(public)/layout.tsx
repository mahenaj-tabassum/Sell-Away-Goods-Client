import Footer from "@/components/Shared/Footer";
import Navbar from "@/components/Shared/Navbar";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      {/* navbar is fixed and 72px (h-18) tall */}
      <main className="pt-18">{children}</main>
      <Footer />
    </>
  );
};

export default PublicLayout;
