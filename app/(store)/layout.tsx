export default function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Navbar will go here */}
      <main>{children}</main>
      {/* Footer will go here */}
    </>
  );
}