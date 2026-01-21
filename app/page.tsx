import Link from 'next/link';
import PostCard from '@/components/PostCard';

const featuredPosts = [
  {
    title: 'The Beauty of Tamil Literature',
    excerpt: 'Explore the rich literary traditions of Tamil, one of the oldest classical languages in the world.',
    date: 'January 15, 2026',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&h=400&fit=crop',
    tags: ['Literature', 'Tamil', 'Culture'],
  },
  {
    title: 'Teaching Tamil to the Next Generation',
    excerpt: 'Tips and resources for parents in the diaspora to help children learn and appreciate Tamil.',
    date: 'January 12, 2026',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
    tags: ['Education', 'Children', 'Language'],
  },
  {
    title: 'Tamil Festivals in America',
    excerpt: 'How Tamil communities across the USA celebrate Pongal, Diwali, and other traditional festivals.',
    date: 'January 10, 2026',
    image: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=600&h=400&fit=crop',
    tags: ['Festivals', 'Community', 'Traditions'],
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Preserving Tamil Heritage in America</h1>
          <p>Connecting the Tamil diaspora through literature, language, and culture. Join us in keeping our rich traditions alive for future generations.</p>
          <div className="hero-buttons">
            <Link href="/posts" className="btn">Explore Library</Link>
            <Link href="/about" className="btn btn-outline">Our Mission</Link>
          </div>
        </div>
      </section>

      <section className="features-section">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">📚</div>
            <h3>Tamil Books</h3>
            <p>Access a curated collection of Tamil literature, from ancient classics to modern works.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎭</div>
            <h3>Cultural Events</h3>
            <p>Stay connected with Tamil cultural events, festivals, and gatherings across the USA.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">👨‍👩‍👧‍👦</div>
            <h3>Community</h3>
            <p>Join a thriving community of Tamil families preserving our heritage together.</p>
          </div>
        </div>
      </section>

      <main>
        <section>
          <h2>Latest Articles</h2>
          <div className="posts-grid">
            {featuredPosts.map((post, index) => (
              <PostCard key={index} {...post} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
