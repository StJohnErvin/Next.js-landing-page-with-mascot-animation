
import './globals.css';
import { ThemeProvider, SoundProvider } from './components/providers';
import ThemeToggle from './components/ThemeToggle';
import SoundToggle from './components/SoundToggle';

export const metadata = { title: 'Doggo – Learn with a smile', description: 'Join the waitlist' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SoundProvider>
            <div className="controls">
              <ThemeToggle />
              <SoundToggle />
            </div>
            {children}
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
