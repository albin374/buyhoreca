import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/useLanguage';
import './BlogSection.css';

export default function BlogSection() {
  const { t } = useLanguage();

  return (
    <section
      id="blog"
      className="blog-section"
      aria-labelledby="blog-section-heading"
    >
      <div className="blog-container">
        <div className="blog-header">
          <div>
            <h2 id="blog-section-heading" className="blog-heading">
              {t.blog.heading}
            </h2>
            <p className="blog-subheading">{t.blog.subheading}</p>
          </div>

          <a href="#all-articles" className="blog-view-all">
            <span>{t.blog.viewAll}</span>
            <ArrowRight size={15} strokeWidth={2.2} className="rtl-flip" />
          </a>
        </div>

        <div className="blog-grid">
          {t.blog.posts.map((post) => (
            <article key={post.id} className="blog-card">
              <a href={`#${post.id}`} className="blog-media">
                <img
                  src={post.image}
                  alt={post.title}
                  className="blog-img"
                  loading="lazy"
                />
                <div className="blog-shade" aria-hidden="true" />
                <span className="blog-category-badge">{post.category}</span>
              </a>

              <div className="blog-body">
                <div className="blog-meta">
                  <span className="blog-meta-item">
                    <Calendar size={13} strokeWidth={2} />
                    <span>{post.date}</span>
                  </span>
                  <span className="blog-meta-item">
                    <Clock size={13} strokeWidth={2} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h3 className="blog-title">
                  <a href={`#${post.id}`}>{post.title}</a>
                </h3>

                <p className="blog-excerpt">{post.excerpt}</p>

                <a href={`#${post.id}`} className="blog-read-more">
                  <span>{t.blog.readMore}</span>
                  <ArrowRight size={14} strokeWidth={2.2} className="rtl-flip" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
