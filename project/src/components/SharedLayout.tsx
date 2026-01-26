import SharedNavbar from './SharedNavbar';
import Footer from './Footer';
import { Outlet, useLocation } from 'react-router-dom';

export default function SharedLayout() {
  const { pathname } = useLocation();
  // Do not show the shared navbar on the homepage because `Hero` provides its own
  const showSharedNavbar = pathname !== '/';

  return (
    <div className="flex flex-col min-h-screen">
      {showSharedNavbar && <SharedNavbar />}
      <main className={`flex-grow ${showSharedNavbar ? 'pt-24' : 'pt-0'}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
