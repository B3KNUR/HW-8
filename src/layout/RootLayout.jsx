import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';
import './RootLayout.css';

function RootLayout() {
  return (
    <div>
      <NavBar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default RootLayout;