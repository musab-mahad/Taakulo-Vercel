import "./globals.css";
import ScrollManager from "@/components/ScrollManager";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ScrollManager />
        {children}
      </body>
    </html>
  );
}
