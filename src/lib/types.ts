export type EventItem = {
  id: string;
  title: string;
  description: string;
  location: string | null;
  event_date: string | null;
  thumbnail: string | null;
  images: string[];
  created_at: string;
  updated_at: string;
};

export type EventInput = {
  title: string;
  description: string;
  location?: string;
  event_date?: string;
  thumbnail?: string;
  images?: string[];
};
