import './globals.css';
import Providers from '../components/Providers';

export const metadata = {
  title: 'GNU // UNIT-01 — Grim Reaper Placeholder',
  description: 'Neural daemon archive asset card.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
