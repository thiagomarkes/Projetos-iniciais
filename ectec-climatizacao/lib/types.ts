export type Settings = Record<
  | 'company_name' | 'logo_url' | 'owner_name' | 'owner_photo_url' | 'phone' | 'whatsapp' | 'email'
  | 'google_url' | 'address' | 'city' | 'state' | 'hours' | 'service_area' | 'map_query'
  | 'hero_title' | 'hero_text' | 'hero_image_url' | 'intro_text' | 'history_text' | 'owner_text'
  | 'experience_text' | 'quality_text' | 'safety_text' | 'care_text' | 'satisfaction_text',
  string
>;
export type Service = { id: string; slug: string; title: string; icon: string; summary: string; description: string; benefits: string; image_url: string; published: boolean; sort: number };
export type Category = { id: string; name: string; sort: number };
export type Media = { id: string; work_id: string; kind: 'image' | 'video' | 'youtube'; stage: 'normal' | 'antes' | 'depois'; url: string; sort: number };
export type Work = { id: string; title: string; description: string; category_id: string | null; published: boolean; created_at: string; work_media: Media[] };
export type Testimonial = { id: string; name: string; photo_url: string | null; rating: number; comment: string; review_date: string; published: boolean };
