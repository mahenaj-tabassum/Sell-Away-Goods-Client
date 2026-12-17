import Footer from "@/components/Shared/Footer";
import Navbar from "@/components/Shared/Navbar";

const PublicLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Navbar />
      <main className="pt-18">{children}</main>
      <Footer />
    </>
  );
};

export default PublicLayout;
