-- Create posts table
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  author TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for now (public access)
CREATE POLICY "Allow all operations on posts" ON posts
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Insert sample data
INSERT INTO posts (title, content, author) VALUES
  ('はじめての投稿', 'NestJSでAPIを作成しました！', 'Admin'),
  ('Vercelへのデプロイ', 'NestJSアプリをVercelにデプロイする方法を学びました。', 'Developer');

