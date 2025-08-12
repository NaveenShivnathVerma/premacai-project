import Header from '../components/common/Header';
import Footer from '../components/common/Footer';

function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-grow container mx-auto p-4">
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default AppLayout;