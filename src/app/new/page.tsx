import Link from "next/link";
import { EventForm } from "@/components/EventForm";

export default function NewEventPage() {
  return (
    <main className="page-narrow">
      <Link href="/" className="back-link">
        ← Về trang chủ
      </Link>
      <h1>Thêm sự kiện</h1>
      <p className="page-lead">
        Điền thông tin chuyến công tác hoặc hoạt động team. Ai cũng có thể xem
        ngay sau khi đăng.
      </p>
      <EventForm />
    </main>
  );
}
