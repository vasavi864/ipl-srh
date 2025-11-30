/*
  # IPL Team Website Database Schema

  1. New Tables
    - `teams`
      - `id` (uuid, primary key)
      - `name` (text, team name)
      - `short_name` (text, abbreviated name)
      - `logo_url` (text, team logo)
      - `founded_year` (integer)
      - `home_ground` (text)
      - `captain` (text)
      - `coach` (text)
      - `total_wins` (integer)
      - `total_losses` (integer)
      - `championships_won` (integer)
      - `primary_color` (text)
      - `secondary_color` (text)
      - `created_at` (timestamp)
    
    - `players`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key)
      - `name` (text)
      - `role` (text: batsman, bowler, all-rounder, wicket-keeper)
      - `jersey_number` (integer)
      - `photo_url` (text)
      - `country` (text)
      - `batting_style` (text)
      - `bowling_style` (text)
      - `matches_played` (integer)
      - `runs_scored` (integer)
      - `wickets_taken` (integer)
      - `bio` (text)
      - `is_active` (boolean)
      - `created_at` (timestamp)
    
    - `matches`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key)
      - `opponent` (text)
      - `match_date` (date)
      - `venue` (text)
      - `match_type` (text: league, playoff, final)
      - `result` (text: won, lost, no-result)
      - `team_score` (text)
      - `opponent_score` (text)
      - `man_of_match` (text)
      - `highlights_url` (text)
      - `created_at` (timestamp)
    
    - `news`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key)
      - `title` (text)
      - `content` (text)
      - `image_url` (text)
      - `author` (text)
      - `published_at` (timestamp)
      - `category` (text: match-report, transfer, injury, general)
      - `created_at` (timestamp)
    
    - `polls`
      - `id` (uuid, primary key)
      - `team_id` (uuid, foreign key)
      - `question` (text)
      - `options` (jsonb array of options)
      - `votes` (jsonb array of vote counts)
      - `is_active` (boolean)
      - `expires_at` (timestamp)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add public read policies for all tables (fan website is public)
*/

CREATE TABLE IF NOT EXISTS teams (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  short_name text NOT NULL,
  logo_url text,
  founded_year integer,
  home_ground text,
  captain text,
  coach text,
  total_wins integer DEFAULT 0,
  total_losses integer DEFAULT 0,
  championships_won integer DEFAULT 0,
  primary_color text DEFAULT '#000000',
  secondary_color text DEFAULT '#FFFFFF',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS players (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  name text NOT NULL,
  role text NOT NULL,
  jersey_number integer,
  photo_url text,
  country text,
  batting_style text,
  bowling_style text,
  matches_played integer DEFAULT 0,
  runs_scored integer DEFAULT 0,
  wickets_taken integer DEFAULT 0,
  bio text,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS matches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  opponent text NOT NULL,
  match_date date NOT NULL,
  venue text,
  match_type text DEFAULT 'league',
  result text,
  team_score text,
  opponent_score text,
  man_of_match text,
  highlights_url text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  image_url text,
  author text,
  published_at timestamptz DEFAULT now(),
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS polls (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  team_id uuid REFERENCES teams(id) ON DELETE CASCADE,
  question text NOT NULL,
  options jsonb NOT NULL,
  votes jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  expires_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE teams ENABLE ROW LEVEL SECURITY;
ALTER TABLE players ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE news ENABLE ROW LEVEL SECURITY;
ALTER TABLE polls ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public read access for teams"
  ON teams FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public read access for players"
  ON players FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public read access for matches"
  ON matches FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public read access for news"
  ON news FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public read access for polls"
  ON polls FOR SELECT
  TO anon
  USING (true);