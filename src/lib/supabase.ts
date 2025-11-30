import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Team = {
  id: string;
  name: string;
  short_name: string;
  logo_url: string | null;
  founded_year: number | null;
  home_ground: string | null;
  captain: string | null;
  coach: string | null;
  total_wins: number;
  total_losses: number;
  championships_won: number;
  primary_color: string;
  secondary_color: string;
  created_at: string;
};

export type Player = {
  id: string;
  team_id: string;
  name: string;
  role: string;
  jersey_number: number | null;
  photo_url: string | null;
  country: string | null;
  batting_style: string | null;
  bowling_style: string | null;
  matches_played: number;
  runs_scored: number;
  wickets_taken: number;
  bio: string | null;
  is_active: boolean;
  created_at: string;
};

export type Match = {
  id: string;
  team_id: string;
  opponent: string;
  match_date: string;
  venue: string | null;
  match_type: string;
  result: string | null;
  team_score: string | null;
  opponent_score: string | null;
  man_of_match: string | null;
  highlights_url: string | null;
  created_at: string;
};

export type News = {
  id: string;
  team_id: string;
  title: string;
  content: string;
  image_url: string | null;
  author: string | null;
  published_at: string;
  category: string;
  created_at: string;
};

export type Poll = {
  id: string;
  team_id: string;
  question: string;
  options: string[];
  votes: { option: string; count: number }[];
  is_active: boolean;
  expires_at: string | null;
  created_at: string;
};
