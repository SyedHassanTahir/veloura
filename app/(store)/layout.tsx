import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { StoreProvider } from "../context/StoreContext";
import AdminRedirect from "../components/AdminRedirect";
import { auth } from "@/auth";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const session = await auth();

  const isAdmin =
    session?.user?.role === "ADMIN";

  if (isAdmin) {
    return (
      <StoreProvider>
        <AdminRedirect />
      </StoreProvider>
    );
  }

  return (
    <StoreProvider>

      <Navbar />

      <main className="min-h-screen">
        {children}
      </main>

      <Footer />

    </StoreProvider>
  );
}