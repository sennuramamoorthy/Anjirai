'use client';

import Link from 'next/link';
import Image from 'next/image';

interface PostCardProps {
  title: string;
  excerpt: string;
  date: string;
  tags?: string[];
  image?: string;
  pdf?: string;
}

export default function PostCard({ title, excerpt, date, tags = [], image, pdf }: PostCardProps) {
  const handlePdfClick = () => {
    if (pdf) {
      window.open(pdf, '_blank');
    }
  };

  return (
    <article className="post-card">
      <div className="post-media">
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            className="post-image-file"
            sizes="(max-width: 768px) 100vw, 300px"
          />
        ) : pdf ? (
          <div className="pdf-preview" onClick={handlePdfClick}>
            <div className="pdf-icon">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zM6 20V4h5v7h7v9H6z"/>
                <path d="M8 12h8v2H8zm0 4h8v2H8z"/>
              </svg>
            </div>
            <span className="pdf-label">PDF Document</span>
            <span className="pdf-click-hint">Click to view</span>
          </div>
        ) : (
          <div className="no-media">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
              <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
            </svg>
          </div>
        )}
      </div>
      <div className="post-content">
        <h3>{title}</h3>
        <p>{excerpt}</p>
        {tags.length > 0 && (
          <div className="post-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
        <span className="post-meta">{date}</span>
        <br /><br />
        <Link href="#" className="read-more">Read More →</Link>
      </div>
    </article>
  );
}
