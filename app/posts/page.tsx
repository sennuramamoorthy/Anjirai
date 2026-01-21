'use client';

import { useState, useMemo } from 'react';
import PostCard from '@/components/PostCard';

const allPosts = [
  {
    title: 'The Beauty of Tamil Literature',
    excerpt: 'Explore the rich literary traditions of Tamil, one of the oldest classical languages in the world.',
    date: 'January 15, 2026',
    tags: ['Literature', 'Tamil', 'Culture'],
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop',
  },
  {
    title: 'Teaching Tamil to the Next Generation',
    excerpt: 'Tips and resources for parents in the diaspora to help children learn and appreciate Tamil.',
    date: 'January 12, 2026',
    tags: ['Education', 'Children', 'Language'],
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
  },
  {
    title: 'Tamil Festivals in America',
    excerpt: 'How Tamil communities across the USA celebrate Pongal, Diwali, and other traditional festivals.',
    date: 'January 10, 2026',
    tags: ['Festivals', 'Community', 'Traditions'],
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&h=400&fit=crop',
  },
  {
    title: 'Thirukkural: Timeless Wisdom',
    excerpt: 'Discover the universal teachings of Thiruvalluvar that remain relevant even after two millennia.',
    date: 'January 8, 2026',
    tags: ['Literature', 'Philosophy', 'Tamil'],
    pdf: '/documents/thirukkural-guide.pdf',
  },
  {
    title: 'Tamil Music and Dance Traditions',
    excerpt: 'From Bharatanatyam to Carnatic music - exploring the artistic heritage of Tamil culture.',
    date: 'January 5, 2026',
    tags: ['Music', 'Dance', 'Arts'],
    image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=600&h=400&fit=crop',
  },
  {
    title: 'Building Tamil Libraries in America',
    excerpt: 'A guide to starting community Tamil book collections and reading groups in your neighborhood.',
    date: 'January 2, 2026',
    tags: ['Community', 'Books', 'Resources'],
    pdf: '/documents/library-guide.pdf',
  },
];

// Extract all unique tags
const allTags = Array.from(new Set(allPosts.flatMap(post => post.tags))).sort();

export default function Posts() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    return allPosts.filter(post => {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some(tag => tag.toLowerCase().includes(query));

      const matchesTag = !selectedTag || post.tags.includes(selectedTag);

      return matchesSearch && matchesTag;
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="page-content">
      <main>
        <section>
          <h2>Tamil Library</h2>

          <div className="search-container">
            <div className="search-bar">
              <input
                type="text"
                placeholder="Search articles by title, content, or tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
              {searchQuery && (
                <button
                  className="clear-search"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            <div className="tag-filters">
              <span className="filter-label">Filter by tag:</span>
              <button
                className={`tag-filter ${!selectedTag ? 'active' : ''}`}
                onClick={() => setSelectedTag(null)}
              >
                All
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  className={`tag-filter ${selectedTag === tag ? 'active' : ''}`}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length > 0 ? (
            <div className="posts-grid">
              {filteredPosts.map((post, index) => (
                <PostCard key={index} {...post} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>No articles found matching your search.</p>
              <button
                className="reset-search"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag(null);
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
