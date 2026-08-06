-- Aphro AI PostgreSQL Schema for Supabase

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255),
    username VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(50) DEFAULT 'customer' CHECK (role IN ('admin', 'customer')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Chat Sessions Table
CREATE TABLE IF NOT EXISTS chat_sessions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'resolved')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Chat Messages Table
CREATE TABLE IF NOT EXISTS chat_messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id UUID REFERENCES chat_sessions(id) ON DELETE CASCADE,
    sender VARCHAR(20) NOT NULL CHECK (sender IN ('user', 'ai')),
    message TEXT NOT NULL,
    sentiment VARCHAR(20) DEFAULT 'neutral' CHECK (sentiment IN ('positive', 'neutral', 'negative')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. Analytics Summary Table
CREATE TABLE IF NOT EXISTS analytics_summary (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    metric_name VARCHAR(100) NOT NULL,
    value NUMERIC(10, 2) NOT NULL,
    date DATE DEFAULT CURRENT_DATE
);

-- Indices for rapid querying & analytical reporting
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
CREATE INDEX IF NOT EXISTS idx_chat_sessions_user_id ON chat_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_session_id ON chat_messages(session_id);
CREATE INDEX IF NOT EXISTS idx_chat_messages_sentiment ON chat_messages(sentiment);
CREATE INDEX IF NOT EXISTS idx_analytics_summary_date ON analytics_summary(date);

-- Insert Initial Seed Data for Demo & Analytics visual verification
INSERT INTO analytics_summary (metric_name, value, date) VALUES
('total_tickets', 1420, CURRENT_DATE - INTERVAL '6 days'),
('positive_sentiment_pct', 68.5, CURRENT_DATE - INTERVAL '6 days'),
('negative_sentiment_pct', 14.2, CURRENT_DATE - INTERVAL '6 days'),

('total_tickets', 1580, CURRENT_DATE - INTERVAL '5 days'),
('positive_sentiment_pct', 71.0, CURRENT_DATE - INTERVAL '5 days'),
('negative_sentiment_pct', 12.8, CURRENT_DATE - INTERVAL '5 days'),

('total_tickets', 1650, CURRENT_DATE - INTERVAL '4 days'),
('positive_sentiment_pct', 74.2, CURRENT_DATE - INTERVAL '4 days'),
('negative_sentiment_pct', 10.5, CURRENT_DATE - INTERVAL '4 days'),

('total_tickets', 1890, CURRENT_DATE - INTERVAL '3 days'),
('positive_sentiment_pct', 72.8, CURRENT_DATE - INTERVAL '3 days'),
('negative_sentiment_pct', 11.4, CURRENT_DATE - INTERVAL '3 days'),

('total_tickets', 2100, CURRENT_DATE - INTERVAL '2 days'),
('positive_sentiment_pct', 78.4, CURRENT_DATE - INTERVAL '2 days'),
('negative_sentiment_pct', 8.9, CURRENT_DATE - INTERVAL '2 days'),

('total_tickets', 2340, CURRENT_DATE - INTERVAL '1 day'),
('positive_sentiment_pct', 81.2, CURRENT_DATE - INTERVAL '1 day'),
('negative_sentiment_pct', 7.5, CURRENT_DATE - INTERVAL '1 day'),

('total_tickets', 2510, CURRENT_DATE),
('positive_sentiment_pct', 84.5, CURRENT_DATE),
('negative_sentiment_pct', 6.2, CURRENT_DATE)
ON CONFLICT DO NOTHING;
