import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - Anjirai',
  description: 'Learn about our mission to preserve Tamil culture and literature in America.',
};

export default function About() {
  return (
    <div className="page-content">
      <main>
        {/* Hero Section */}
        <section className="about-hero">
          <h1>About Anjirai</h1>
          <p>Preserving and promoting Tamil culture, language, and literature among the Tamil diaspora in the United States.</p>
        </section>

        {/* Introduction */}
        <section className="about-intro">
          <div className="intro-content">
            <p>Tamil is one of the world&apos;s oldest classical languages, with a rich literary tradition spanning over 2,000 years. From the ancient Sangam literature to modern Tamil novels and poetry, our heritage is a treasure trove of wisdom, art, and cultural identity.</p>
            <p>At Anjirai, we believe that language and literature are the soul of a culture. Our mission is to ensure that Tamil traditions, stories, and values are passed down to future generations.</p>
          </div>
        </section>

        {/* Mission Tiles */}
        <section>
          <h2>Our Mission</h2>
          <div className="about-tiles">
            <div className="about-tile">
              <div className="tile-icon">📚</div>
              <h3>Promote Reading</h3>
              <p>Encourage reading Tamil books and literature among all age groups in our community.</p>
            </div>
            <div className="about-tile">
              <div className="tile-icon">👥</div>
              <h3>Build Community</h3>
              <p>Create a vibrant community of Tamil book lovers and culture enthusiasts.</p>
            </div>
            <div className="about-tile">
              <div className="tile-icon">🎉</div>
              <h3>Celebrate Culture</h3>
              <p>Organize events celebrating Tamil festivals, art, and traditions.</p>
            </div>
            <div className="about-tile">
              <div className="tile-icon">🎓</div>
              <h3>Educate Youth</h3>
              <p>Support Tamil language education for children growing up in America.</p>
            </div>
          </div>
        </section>

        {/* Programs Section */}
        <section>
          <h2>Our Programs</h2>
          <div className="program-tiles">
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">📖</span>
                <h3>Tamil Book Club</h3>
              </div>
              <p>Monthly reading sessions featuring classic and contemporary Tamil literature. Join fellow readers to discuss and explore Tamil works together.</p>
            </div>
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">👧</span>
                <h3>Children&apos;s Tamil Classes</h3>
              </div>
              <p>Fun and engaging language lessons designed for young learners. Help your children connect with their roots through interactive Tamil education.</p>
            </div>
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">🪔</span>
                <h3>Cultural Festivals</h3>
              </div>
              <p>Celebrating Pongal, Tamil New Year, Diwali, and other traditional occasions with the community. Experience the joy of our festivals together.</p>
            </div>
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">✍️</span>
                <h3>Author Talks</h3>
              </div>
              <p>Interactions with Tamil writers and literary scholars. Gain insights into Tamil literature from the creators themselves.</p>
            </div>
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">🎭</span>
                <h3>Heritage Workshops</h3>
              </div>
              <p>Learn traditional arts, music, dance, and crafts. Hands-on experiences to keep our artistic traditions alive.</p>
            </div>
            <div className="program-tile">
              <div className="program-header">
                <span className="program-icon">🏛️</span>
                <h3>Community Library</h3>
              </div>
              <p>Access our growing collection of Tamil books, magazines, and resources. Borrow, read, and contribute to our shared library.</p>
            </div>
          </div>
        </section>

        {/* Why Anjirai */}
        <section className="why-section">
          <div className="why-content">
            <h2>Why &quot;Anjirai&quot;?</h2>
            <p>The name &quot;Anjirai&quot; reflects our deep connection to Tamil heritage. It represents our commitment to being a guiding light for Tamil culture in America – a place where traditions are honored and shared with love across generations.</p>
          </div>
        </section>

        {/* Join Us CTA */}
        <section className="join-section">
          <div className="join-content">
            <h2>Join Our Community</h2>
            <p>Whether you&apos;re a Tamil speaker looking to reconnect with your roots, a parent wanting to teach your children about their heritage, or simply someone interested in one of the world&apos;s most ancient cultures – you&apos;re welcome here.</p>
            <p className="tamil-text">வாழ்க தமிழ்!</p>
            <a href="/contact" className="btn">Get Involved</a>
          </div>
        </section>
      </main>
    </div>
  );
}
