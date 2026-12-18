// Blog Section with Search, Category and Tag Filtering

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Search,
  X,
} from "lucide-react";

import { Link } from "react-router-dom";
import { blogPosts } from "../data/blogData";

const categories = ["All", "React", "JavaScript", "CSS"];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState(() => {
    const savedCategory = localStorage.getItem("blog-category");

    return categories.includes(savedCategory || "")
      ? savedCategory!
      : "All";
  });

  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("blog-category", activeCategory);
  }, [activeCategory]);

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory =
      activeCategory === "All" ||
      post.category === activeCategory;

    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      post.title.toLowerCase().includes(query) ||
      post.description.toLowerCase().includes(query) ||
      post.category.toLowerCase().includes(query) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(query)
      );

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="blog" className="blog-section">
      <div className="blog-container">

        <div className="blog-heading scroll-reveal">
          <span className="blog-label">MY BLOG</span>

          <h2>
            Latest <span>Articles</span>
          </h2>

          <p>
            Sharing my knowledge, experiences, and learning journey
            in web development.
          </p>
        </div>

        {/* Search Box */}
        <div className="blog-search">
          <Search size={20} />

          <input
            type="text"
            placeholder="Search articles, topics or tags..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="blog-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={`blog-filter ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category === "All" ? "All Articles" : category}
            </button>
          ))}
        </div>

        {/* Blog Cards */}
        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <article className="blog-card" key={post.id}>
              <div className="blog-card-content">

                <span className="blog-category">
                  {post.category}
                </span>

                <h3>{post.title}</h3>

                <p className="blog-description">
                  {post.description}
                </p>

                {/* Article Tags */}
                <div className="blog-tags">
                  {post.tags.map((tag) => (
                    <span className="blog-tag" key={tag}>
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Article Information */}
                <div className="blog-meta">
                  <span>
                    <CalendarDays size={15} />
                    {post.date}
                  </span>

                  <span>
                    <Clock3 size={15} />
                    {post.readTime}
                  </span>
                </div>

                <Link
                  to={`/blog/${post.id}`}
                  className="blog-read-more"
                >
                  Read Article
                  <ArrowUpRight size={18} />
                </Link>

              </div>
            </article>
          ))}
        </div>

        {/* Empty Search Result */}
        {filteredPosts.length === 0 && (
          <p className="blog-empty">
            No articles found. Try another keyword.
          </p>
        )}

      </div>
    </section>
  );
}