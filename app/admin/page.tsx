import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readProductsFromDisk } from "@/lib/catalogPersistence";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const products = authenticated ? readProductsFromDisk() : [];

  return <AdminDashboard initialAuthenticated={authenticated} initialProducts={products} />;
}
