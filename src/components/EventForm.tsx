"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export function EventForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [previews, setPreviews] = useState<string[]>([]);

  function onThumbnailChange(files: FileList | null) {
    if (!files?.[0]) {
      setThumbnailPreview("");
      return;
    }
    setThumbnailPreview(URL.createObjectURL(files[0]));
  }

  function onFilesChange(files: FileList | null) {
    if (!files) {
      setPreviews([]);
      return;
    }
    const urls = Array.from(files)
      .slice(0, 8)
      .map((file) => URL.createObjectURL(file));
    setPreviews(urls);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const form = new FormData(event.currentTarget);
      const response = await fetch("/api/events", {
        method: "POST",
        body: form,
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || "Không tạo được sự kiện");
      }

      router.push(`/events/${payload.data.id}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Có lỗi xảy ra");
      setSubmitting(false);
    }
  }

  return (
    <form className="event-form" onSubmit={onSubmit}>
      <label>
        <span>Tiêu đề</span>
        <input
          name="title"
          required
          maxLength={120}
          placeholder="VD: Team trip Đà Lạt 2026"
        />
      </label>

      <label>
        <span>Mô tả</span>
        <textarea
          name="description"
          rows={6}
          placeholder="Chia sẻ hoạt động, điểm nhấn, ai tham gia..."
        />
      </label>

      <div className="form-row">
        <label>
          <span>Ngày diễn ra</span>
          <input name="event_date" type="date" />
        </label>
        <label>
          <span>Địa điểm</span>
          <input name="location" placeholder="VD: Đà Lạt, Lâm Đồng" />
        </label>
      </div>

      <label className="file-label">
        <span>Thumbnail</span>
        <input
          name="thumbnail"
          type="file"
          accept="image/*"
          onChange={(e) => onThumbnailChange(e.target.files)}
        />
        <p className="hint">Chọn 1 ảnh đại diện hiển thị trên timeline.</p>
      </label>

      {thumbnailPreview && (
        <div className="thumbnail-preview">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={thumbnailPreview} alt="Thumbnail preview" />
        </div>
      )}

      <label className="file-label">
        <span>Hình ảnh</span>
        <input
          name="images"
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => onFilesChange(e.target.files)}
        />
        <p className="hint">Có thể chọn nhiều ảnh (tối đa khuyến nghị 8).</p>
      </label>

      {previews.length > 0 && (
        <div className="preview-grid">
          {previews.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" />
          ))}
        </div>
      )}

      {error && <p className="form-error">{error}</p>}

      <button type="submit" className="primary-btn" disabled={submitting}>
        {submitting ? "Đang lưu..." : "Đăng sự kiện"}
      </button>
    </form>
  );
}
