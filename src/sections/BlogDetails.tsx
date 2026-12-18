// Premium Blog Article Details Page

import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Tag,
  BookOpen,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";
import { blogPosts } from "../data/blogData";

export default function BlogDetails() {
  const { id } = useParams();

  const post = blogPosts.find(
    (article) => article.id === Number(id)
  );

  if (!post) {
    return (
      <section className="blog-details-section">
        <div className="blog-details-container">
          <h2>Article Not Found</h2>

          <Link to="/#blog" className="blog-back-button">
            <ArrowLeft size={18} />
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="blog-details-section">
      <div className="blog-details-container">

        {/* Back Button */}
        <Link to="/#blog" className="blog-back-button">
          <ArrowLeft size={18} />
          Back to Blog
        </Link>

        <article className="blog-article">

          {/* Article Header */}
          <header className="blog-article-header">

            <span className="blog-article-category">
              {post.category}
            </span>

            <h1>{post.title}</h1>

            <p className="blog-article-description">
              {post.description}
            </p>

            {/* Article Meta */}
            <div className="blog-article-meta">

              <span>
                <CalendarDays size={17} />
                {post.date}
              </span>

              <span>
                <Clock3 size={17} />
                {post.readTime}
              </span>

              <span>
                <BookOpen size={17} />
                Technical Article
              </span>

            </div>

          </header>

          {/* Article Divider */}
          <div className="blog-article-divider" />

          {/* Article Content */}
          <div className="blog-article-content">

            {post.content.map((paragraph, index) => (
              <p key={index}>
                {paragraph}
              </p>
            ))}

          </div>

          {/* Article Tags */}
          <div className="blog-article-tags">

            <div className="blog-tags-heading">
              <Tag size={18} />
              <h3>Related Topics</h3>
            </div>

            <div className="blog-tags">
              {post.tags.map((tag) => (
                <span className="blog-tag" key={tag}>
                  #{tag}
                </span>
              ))}
            </div>

          </div>

          {/* Article Footer */}
          <footer className="blog-article-footer">
            <p>Thanks for reading!</p>

            <Link to="/#blog" className="blog-back-button">
              <ArrowLeft size={18} />
              Explore More Articles
            </Link>
          </footer>

        </article>

      </div>
    </section>
  );
}