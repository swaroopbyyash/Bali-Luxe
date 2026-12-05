import './admin.css';
import AdminGate from '@/components/AdminGate';

export const metadata = {
  title: 'Bali Luxe — Management Portal',
  description: 'Staff estate and journal management portal',
  robots: 'noindex, nofollow',
};

export default function AdminLayout({ children }) {
  return <AdminGate title="Management Portal">{children}</AdminGate>;
}
