// app/layout.js

export const metadata = {
  title: "JustDial App",
  description: "Next.js + Prisma + PostgreSQL",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
