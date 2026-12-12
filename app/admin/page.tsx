import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { fetchAdminProducts } from "@/lib/catalogPersistence";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Panel",
  robots: { index: false, follow: false },
};

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string }>;
}) {
  const authenticated = await isAdminAuthenticated();
  const products = authenticated ? await fetchAdminProducts() : [];
  const { edit } = await searchParams;

  return (
    <AdminDashboard
      initialAuthenticated={authenticated}
      initialProducts={products}
      initialEditId={edit}
    />
  );
}
