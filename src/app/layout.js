import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ThemeToggle from '../components/ThemeToggle';
// import ToastProvider from '../components/Toast';
import { AuthProvider } from '../lib/auth';
import { ToastProvider } from '@/components/Toast';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'Product App',
  description: 'A simple product management app with Next.js and NextAuth.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light">
      <body className={inter.className}>
        <AuthProvider>
          <ToastProvider>
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <ThemeToggle />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}