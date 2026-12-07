#!/usr/bin/env python3
"""Seed All Hands events from PPTX media. Run on the VPS against localhost."""

from __future__ import annotations

import json
import mimetypes
import os
import uuid
from pathlib import Path
from urllib import request

BASE = os.environ.get("EVENTS_API", "http://127.0.0.1:3020")
MEDIA = Path(os.environ.get("EVENTS_MEDIA", "/tmp/enfarm-pptx-media"))

EVENTS = [
    {
        "title": "All Hands Enfarm — From ideas to impact",
        "description": """Company Meeting do Software Team host.

Agenda 60 phút:
01. Mở đầu — Bức tranh 6 team Enfarm (5 phút)
02. Enfarm 14 ngày qua — Hoạt động và cập nhật các team (15 phút)
03. Inside Software — Bài toán, công việc và quy trình phát triển (20 phút)
04. Nguyên tắc & thảo luận — Sáu nguyên tắc và cách phối hợp (10 phút)
05. Quiz — Quét mã QR để tham gia (5 phút)
06. One Enfarm — Hướng tới cột mốc 4 năm và tổng kết (5 phút)

Chủ đề: Grow with Insights. Từ ý tưởng đến tác động thực tế cho nhà nông.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image1.png",
        "images": ["image33.png", "image2.jpeg", "image3.jpeg"],
    },
    {
        "title": "6 team. Một mục tiêu.",
        "description": """Mỗi team đóng góp một mắt xích vào giá trị cho nhà nông.

• Agronomy — Nghiên cứu canh tác & khuyến nghị
• Hardware — Thiết bị, cảm biến & gateway
• Software — Ứng dụng, nền tảng dữ liệu & AI
• Marketing — Thương hiệu, nội dung & truyền thông
• Sales — Khách hàng & triển khai dự án
• Operations — Vận hành nội bộ & hậu cần

Một Enfarm. Grow with Insights.""",
        "location": "Enfarm",
        "event_date": "2026-12-06",
        "thumbnail": "image4.jpeg",
        "images": ["image5.jpeg", "image6.jpeg", "image7.jpeg"],
    },
    {
        "title": "Enfarm 14 ngày qua — Company Pulse",
        "description": """Từ văn phòng TP.HCM và các chuyến đi thực địa đến những cột mốc tháng 12.

Trong kỳ:
• Văn phòng TP.HCM và thực địa — Không gian mới, hoạt động Phú Mỹ và thu thập mẫu đất
• 04.12 — Chung kết AgiTech: Enfarm tại cuộc thi khởi nghiệp nông nghiệp công nghệ cao
• 05.12 — ESG Workshop: Trao đổi về nông nghiệp bền vững tại văn phòng
• 13.12 (sắp tới) — Enfarm tròn 4 năm: Cột mốc kỷ niệm thành lập Enfarm""",
        "location": "TP.HCM & thực địa",
        "event_date": "2026-12-01",
        "thumbnail": "image8.jpeg",
        "images": ["image9.jpeg", "image10.jpeg", "image11.jpeg", "image12.jpeg"],
    },
    {
        "title": "Văn phòng Enfarm TP.HCM",
        "description": """Khu làm việc, phòng họp và không gian sinh hoạt chung của Enfarm tại TP.HCM.

Không gian mới đồng hành cùng các team trong giai đoạn tăng tốc sản phẩm và phối hợp liên phòng ban.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-11-28",
        "thumbnail": "image13.jpeg",
        "images": ["image14.jpeg", "image15.jpeg", "image16.jpeg", "image17.jpeg"],
    },
    {
        "title": "Phú Mỹ — Thu thập mẫu đất & khảo sát nông dân",
        "description": """Trong kỳ, Enfarm khảo sát nông dân tại Phú Mỹ, thu thập mẫu đất và tiếp nhận vận hành vườn Cư Pơng.

Hoạt động thực địa giúp Agronomy, Hardware và Software nối dữ liệu hiện trường với sản phẩm.""",
        "location": "Phú Mỹ",
        "event_date": "2026-11-25",
        "thumbnail": "image18.jpeg",
        "images": ["image19.jpeg", "image20.jpeg", "image21.jpeg", "image22.jpeg"],
    },
    {
        "title": "Chung kết AgiTech — Enfarm trên sân khởi nghiệp",
        "description": """04.12 — Chung kết cuộc thi khởi nghiệp đổi mới sáng tạo trong nông nghiệp công nghệ cao.

Thông điệp Enfarm mang đến:
“Một mùa vụ là tương lai của cả nhà.”

Enfarm chia sẻ hành trình Grow with Insights và giá trị mang lại cho nhà nông.""",
        "location": "AgiTech Final",
        "event_date": "2026-12-04",
        "thumbnail": "image23.jpeg",
        "images": ["image24.jpeg", "image25.png", "image26.jpeg"],
    },
    {
        "title": "ESG Workshop tại Enfarm",
        "description": """05.12 — Cùng trao đổi về nông nghiệp bền vững tại văn phòng Enfarm.

Workshop tập trung vào góc nhìn ESG, cách Enfarm gắn sản phẩm với canh tác bền vững và trách nhiệm với cộng đồng nông hộ.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-05",
        "thumbnail": "image27.jpeg",
        "images": ["image28.jpeg", "image29.jpeg"],
    },
    {
        "title": "Operations & Hardware updates",
        "description": """Cập nhật nhanh từ Operations và Hardware trong All Hands:

Operations
• Kế hoạch kỷ niệm 4 năm Enfarm
• Kế hoạch khám sức khỏe cho team

Hardware
• Zalo Bot hỗ trợ Sales
• Q4G hoàn thành M1
• Tiếp nhận gói Phú Mỹ""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image30.jpeg",
        "images": ["image31.jpeg", "image32.jpeg"],
    },
    {
        "title": "Inside Software — Bài toán và lớp hệ thống",
        "description": """Software phải giải những vấn đề nào?
• Hiểu nhu cầu — Ai dùng, dùng để làm gì?
• Dữ liệu đáng tin — Đúng, đủ và kịp thời
• Dùng ngoài vườn — Dùng được khi mạng yếu
• Vận hành ổn định — Phát hiện lỗi, khôi phục sớm

Ba lớp Software đảm nhận:
1. Ứng dụng — Web / Di động
2. Nền tảng — API / Kết nối thiết bị
3. Dữ liệu & AI — Chất lượng dữ liệu / Mô hình AI

Phần mọi người nhìn thấy và phần việc phía sau đều cần phối hợp chặt với các team.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image2.jpeg",
        "images": ["image3.jpeg", "image4.jpeg", "image5.jpeg"],
    },
    {
        "title": "Vòng đời phát triển sản phẩm Enfarm",
        "description": """Từ nhu cầu đến phát hành — chu trình 6 bước:

01. Hiểu nhu cầu — Sales · Agronomy · Software
02. Chốt phạm vi — Software · Các team liên quan
03. Phát triển — Software · Hardware
04. Kiểm thử — Software · Agronomy · Hardware
05. Phát hành — Software · Operations · Sales
06. Theo dõi & cải tiến — Software · Sales · Operations

Phản hồi quay lại bước hiểu nhu cầu để vòng sau tốt hơn.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image6.jpeg",
        "images": ["image7.jpeg", "image8.jpeg"],
    },
    {
        "title": "Agile hay SWAT? Cách phân luồng công việc",
        "description": """Phân luồng theo mức ảnh hưởng và tính khẩn cấp.

Agile — Tính năng, cải tiến và lỗi thông thường
• Ưu tiên → Phát triển → Kiểm chứng

SWAT — Sự cố cần khôi phục nhanh
• Đánh giá → Khoanh vùng → Khôi phục

Một mẫu intake chung giúp gửi yêu cầu để team hành động:
01. Bối cảnh
02. Hiện tượng
03. Ảnh hưởng
04. Liên hệ""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image9.jpeg",
        "images": ["image10.jpeg", "image11.jpeg"],
    },
    {
        "title": "6 nguyên tắc làm việc Enfarm",
        "description": """Luôn dám làm, không chỉ nói.

1. LUÔN double chéo — Nghĩ đến người sau, nghĩ đến người dùng
2. DÁM hỏi cho thấu — Chưa rõ thì hỏi cho rõ, hiểu mục tiêu rồi hãy làm
3. LÀM chuẩn để nhân rộng — Tìm cái có sẵn, làm bài bản để dùng lại
4. KHÔNG chơi với “tưởng” — Không chắc thì kiểm, dữ kiện trước suy đoán sau
5. CHỈ thừa, không thiếu — Đủ thông tin, đủ phương án và đề xuất rõ
6. NÓI đi, ngại chi — Thấy vấn đề hay cơ hội, hãy nói sớm""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image12.jpeg",
        "images": ["image13.jpeg", "image14.jpeg"],
    },
    {
        "title": "Chốt cách phối hợp giữa các team",
        "description": """Chọn một việc, chốt người phụ trách và hạn hoàn thành.

• Agronomy + Software — Kiểm chứng ý nghĩa của dữ liệu
• Hardware + Software — Thống nhất chuẩn dữ liệu thiết bị
• Sales + Software — Phản hồi và kỳ vọng của khách hàng
• Marketing + Operations — Hướng dẫn và hỗ trợ sau phát hành""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image15.jpeg",
        "images": ["image16.jpeg", "image17.jpeg"],
    },
    {
        "title": "All Hands Quiz — Quét mã tham gia",
        "description": """Quiz trong Company Meeting để cả công ty cùng tương tác và ghi nhớ các điểm chính của buổi All Hands.

Tham gia tại: https://joinmyquiz.com/pro?gc=22236203

Software Team dẫn chương trình. Grow with Insights.""",
        "location": "Văn phòng Enfarm TP.HCM",
        "event_date": "2026-12-06",
        "thumbnail": "image25.png",
        "images": ["image1.png"],
    },
    {
        "title": "One Enfarm — Hướng tới cột mốc 4 năm",
        "description": """13.12.2022 – 13.12.2026

One enfarm.
Grow with insights.

Hiểu công ty • Hiểu nhau • Học lẫn nhau • Phối hợp tốt hơn

Kỷ niệm 4 năm thành lập Enfarm — khoảnh khắc cùng nhìn lại hành trình và hướng tới giai đoạn tiếp theo.""",
        "location": "Enfarm",
        "event_date": "2026-12-13",
        "thumbnail": "image26.jpeg",
        "images": ["image30.jpeg", "image31.jpeg", "image32.jpeg", "image33.png"],
    },
]


def encode_multipart(fields, files):
    boundary = f"----enfarm{uuid.uuid4().hex}"
    body = bytearray()

    for name, value in fields.items():
        body.extend(f"--{boundary}\r\n".encode())
        body.extend(f'Content-Disposition: form-data; name="{name}"\r\n\r\n'.encode())
        body.extend(f"{value}\r\n".encode())

    for name, path in files:
        data = path.read_bytes()
        ctype = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
        body.extend(f"--{boundary}\r\n".encode())
        body.extend(
            f'Content-Disposition: form-data; name="{name}"; filename="{path.name}"\r\n'.encode()
        )
        body.extend(f"Content-Type: {ctype}\r\n\r\n".encode())
        body.extend(data)
        body.extend(b"\r\n")

    body.extend(f"--{boundary}--\r\n".encode())
    return body, boundary


def main():
    if not MEDIA.exists():
        raise SystemExit(f"Media folder not found: {MEDIA}")

    created = 0
    for i, event in enumerate(EVENTS, 1):
        fields = {
            "title": event["title"],
            "description": event["description"],
            "location": event["location"],
            "event_date": event["event_date"],
        }
        files = []
        thumb = MEDIA / event["thumbnail"]
        if thumb.exists():
            files.append(("thumbnail", thumb))
        for img in event["images"]:
            path = MEDIA / img
            if path.exists():
                files.append(("images", path))

        body, boundary = encode_multipart(fields, files)
        req = request.Request(
            f"{BASE}/api/events",
            data=body,
            headers={"Content-Type": f"multipart/form-data; boundary={boundary}"},
            method="POST",
        )
        try:
            with request.urlopen(req, timeout=180) as resp:
                payload = json.loads(resp.read().decode())
                created += 1
                print(f"[{i}/{len(EVENTS)}] OK {event['title'][:70]}")
                print(f"         {payload['data']['id']}")
        except Exception as exc:
            print(f"[{i}/{len(EVENTS)}] FAIL {event['title'][:70]} -> {exc}")
            if hasattr(exc, "read"):
                print(exc.read().decode()[:400])

    print(f"\nCreated: {created}/{len(EVENTS)}")


if __name__ == "__main__":
    main()
