-- Roblox Nexus Database Schema
-- Run this file to create all necessary tables

-- Create database (uncomment if needed)
-- CREATE DATABASE IF NOT EXISTS roblox_nexus;
-- USE roblox_nexus;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role ENUM('user', 'moderator', 'admin') DEFAULT 'user',
    avatar VARCHAR(255),
    bio TEXT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Posts table
CREATE TABLE IF NOT EXISTS posts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    category ENUM('general', 'game_dev', 'events') DEFAULT 'general',
    authorId INT NOT NULL,
    likes INT DEFAULT 0,
    reports INT DEFAULT 0,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (authorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Comments table
CREATE TABLE IF NOT EXISTS comments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    content TEXT NOT NULL,
    postId INT NOT NULL,
    authorId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (postId) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (authorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type ENUM('tournament', 'meetup', 'workshop', 'other') DEFAULT 'meetup',
    startDate DATETIME NOT NULL,
    endDate DATETIME,
    location VARCHAR(255),
    maxParticipants INT,
    creatorId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (creatorId) REFERENCES users(id) ON DELETE CASCADE
);

-- Event participants table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS event_participants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    eventId INT NOT NULL,
    userId INT NOT NULL,
    joinedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_participation (eventId, userId)
);

-- User follows table (many-to-many relationship)
CREATE TABLE IF NOT EXISTS user_follows (
    id INT AUTO_INCREMENT PRIMARY KEY,
    followerId INT NOT NULL,
    followingId INT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (followerId) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (followingId) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_follow (followerId, followingId)
);

-- Indexes for better performance
CREATE INDEX idx_posts_author ON posts(authorId);
CREATE INDEX idx_posts_category ON posts(category);
CREATE INDEX idx_comments_post ON comments(postId);
CREATE INDEX idx_comments_author ON comments(authorId);
CREATE INDEX idx_events_creator ON events(creatorId);
CREATE INDEX idx_events_start_date ON events(startDate);
CREATE INDEX idx_event_participants_event ON event_participants(eventId);
CREATE INDEX idx_event_participants_user ON event_participants(userId);
CREATE INDEX idx_user_follows_follower ON user_follows(followerId);
CREATE INDEX idx_user_follows_following ON user_follows(followingId);

-- Insert sample data (optional - remove in production)
INSERT INTO users (username, email, password, role, bio) VALUES
('admin', 'admin@robloxnexus.com', '$2b$10$hashedpassword', 'admin', 'Administrator of Roblox Nexus'),
('moderator', 'mod@robloxnexus.com', '$2b$10$hashedpassword', 'moderator', 'Community Moderator'),
('player1', 'player1@example.com', '$2b$10$hashedpassword', 'user', 'Roblox player and developer');

INSERT INTO posts (title, content, category, authorId) VALUES
('Welcome to Roblox Nexus!', 'Welcome to our community platform for Roblox players and developers.', 'general', 1),
('Game Development Tips', 'Here are some tips for developing games on Roblox...', 'game_dev', 3);

INSERT INTO events (title, description, type, startDate, endDate, location, maxParticipants, creatorId) VALUES
('Roblox Game Jam', 'Join our monthly game jam event!', 'tournament', '2024-02-01 10:00:00', '2024-02-02 18:00:00', 'Online', 50, 1);
