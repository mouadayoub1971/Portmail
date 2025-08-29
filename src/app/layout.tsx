import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Layout from '@/components/layout/Layout';

const geistSans = Geist({
 variable: '--font-geist-sans',
 subsets: ['latin'],
});

const geistMono = Geist_Mono({
 variable: '--font-geist-mono',
 subsets: ['latin'],
});

export const metadata: Metadata = {
 title: 'Portail Patient - Carnet de Suivi Médical',
 description: 'Votre portail personnel pour le suivi de vos rendez-vous médicaux et recommandations santé',
};

export default function RootLayout({
 children,
}: Readonly<{
 children: React.ReactNode;
}>) {
 return (
  <html lang="fr">
   <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
    <Layout>{children}</Layout>
   </body>
  </html>
 );
}
