import React from "react";
import { useStaticQuery, graphql } from "gatsby";
import { useLanguage } from "../context/LanguageContext";
import "../styles/blog.css";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  slug: {
    current: string;
  };
  language: string;
  mainImage?: {
    asset: {
      url: string;
    };
    alt?: string;
  };
  categories?: Array<{
    title: string;
  }>;
}

const Blog: React.FC = () => {
  const { language } = useLanguage();

  const data = useStaticQuery(graphql`
    query BlogSectionQuery {
      allSanityPost(sort: { publishedAt: DESC }, limit: 3) {
        nodes {
          id
          title
          slug {
            current
          }
          excerpt
          publishedAt
          language
          mainImage {
            asset {
              url
            }
          }
          categories {
            title
          }
        }
      }
    }
  `);

  const allPosts: BlogPost[] = data.allSanityPost.nodes;
  const posts = allPosts.filter((post) => post.language === language);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "pt-BR" ? "pt-BR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  // If no posts from Sanity, show sample posts
  if (posts.length === 0) {
    return (
      <section id="blog" className="blog">
        <div className="blog-container">
          <div className="blog-header">
            <h2 className="blog-title">{language === "pt-BR" ? "Notícias do Clube" : "Club News"}</h2>
            <p className="blog-subtitle">
              {language === "pt-BR" 
                ? "Acompanhe as últimas novidades, conquistas e eventos do Hóquei Clube Desterro"
                : "Follow the latest news, achievements and events from Hóquei Clube Desterro"}
            </p>
          </div>

          <div className="blog-empty-state">
            <p>
              {language === "pt-BR"
                ? "Em breve você encontrará aqui as últimas notícias do clube."
                : "Soon you will find the latest club news here."}
            </p>
          </div>

          <div className="blog-cta">
            <a href="/blog" className="blog-cta-button">
              {language === "pt-BR" ? "Ver todas as notícias" : "View all news"}
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="blog" className="blog">
      <div className="blog-container">
        <div className="blog-header">
          <h2 className="blog-title">{language === "pt-BR" ? "Notícias do Clube" : "Club News"}</h2>
          <p className="blog-subtitle">
            {language === "pt-BR" 
              ? "Acompanhe as últimas novidades, conquistas e eventos do Hóquei Clube Desterro"
              : "Follow the latest news, achievements and events from Hóquei Clube Desterro"}
          </p>
        </div>

        <div className="blog-grid">
          {posts.map((post) => (
            <article key={post.id} className="blog-card">
              {post.mainImage && (
                <div className="blog-card-image">
                  <img
                    src={post.mainImage.asset.url}
                    alt={post.title}
                  />
                  {post.categories && post.categories.length > 0 && (
                    <div className="blog-card-category">{post.categories[0].title}</div>
                  )}
                </div>
              )}
              <div className="blog-card-content">
                <div className="blog-card-date">{formatDate(post.publishedAt)}</div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>
                <a href={`/blog/${post.slug.current}`} className="blog-card-link">
                  {language === "pt-BR" ? "Ler mais" : "Read more"} →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-cta">
          <a href="/blog" className="blog-cta-button">
            {language === "pt-BR" ? "Ver todas as notícias" : "View all news"}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Blog;
