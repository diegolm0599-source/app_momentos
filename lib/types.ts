export interface Memory {
  id: string;
  position: number;
  title: string;
  emoji: string;
  description: string;
  author: string | null;
  unlock_time: string | null;
  is_special: boolean;
  bg_color: string;
  revealed: boolean;
  image_path: string | null;
  revealed_at: string | null;
  created_at: string;
}

export interface Wish {
  id: number;
  name: string;
  message: string;
  emoji: string;
  created_at: string;
}
