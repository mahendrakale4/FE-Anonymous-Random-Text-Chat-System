import "./globals.css";

export const metadata = {
  title: "Random Chat",
  description: "Anonymous random text chat",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
