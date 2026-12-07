"use client";

import { useRouter } from "next/navigation";

export function BackToTimeline() {
  const router = useRouter();

  return (
    <button
      type="button"
      className="ghost-btn"
      onClick={() => {
        if (window.history.length > 1) {
          router.back();
          return;
        }
        router.push("/");
      }}
    >
      ← Về timeline
    </button>
  );
}
