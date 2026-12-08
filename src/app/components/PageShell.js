import Navbar from './Navbar';
import Footer from './Footer';
import MobileStickyBar from './MobileStickyBar';
import WhatsAppFloat from './WhatsAppFloat';

export default function PageShell({ children }) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="inner-page-main">
        {children}
      </main>
      <Footer />
      <MobileStickyBar />
      <WhatsAppFloat />
    </>
  );
}
