import './globals.css';

export const metadata = {
  title: 'Chathura Karunasekara | Senior Backend Engineer',
  description:
    'Portfolio of Chathura Karunasekara, Senior Backend Engineer specializing in scalable .NET backends, microservices, and AI-powered search.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

