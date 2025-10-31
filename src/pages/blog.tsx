import React from "react";
import { graphql, Link, PageProps } from "gatsby";
import { useLanguage } from "../context/LanguageContext";
import { ThemeProvider } from "../context/ThemeContext";
import { LanguageProvider } from "../context/LanguageContext";
import Header from "../components/Header";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import "../styles/global.css";
import "../styles/blog-page.css";

interface BlogPageData {
  allSanityPost: {
    nodes: Array<{
      id: string;
      title: string;
      slug: {
        current: string;
      };
      excerpt: string;
      publishedAt: string;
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
      author?: {
        name: string;
      };
    }>;
  };
}

const BlogPage: React.FC<PageProps<BlogPageData>> = ({ data }) => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BlogPageContent data={data} />
      </LanguageProvider>
    </ThemeProvider>
  );
};

const BlogPageContent: React.FC<{ data: BlogPageData }> = ({ data }) => {
  const { language } = useLanguage();

  const posts = data.allSanityPost.nodes.filter(
    (post) => post.language === language
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === "pt-BR" ? "pt-BR" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <>
      <Header />
      <main className="blog-page">
        <div className="blog-page-header">
          <h1 className="blog-page-title">
            {language === "pt-BR" ? "Notícias do Clube" : "Club News"}
          </h1>
          <p className="blog-page-subtitle">
            {language === "pt-BR"
              ? "Todas as novidades, conquistas e eventos do Hóquei Clube Desterro"
              : "All news, achievements and events from Hóquei Clube Desterro"}
          </p>
        </div>

        <div className="blog-page-grid">
          {posts.length === 0 ? (
            <div className="blog-page-empty">
              <p>
                {language === "pt-BR"
                  ? "Nenhuma notícia publicada ainda."
                  : "No news published yet."}
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <article key={post.id} className="blog-page-card">
                <Link to={`/blog/${post.slug.current}`} className="blog-page-card-link">
                  {post.mainImage && (
                    <div className="blog-page-card-image">
                      <img
                        src={post.mainImage.asset.url}
                        alt={post.title}
                      />
                      {post.categories && post.categories.length > 0 && (
                        <div className="blog-page-card-category">
                          {post.categories[0].title}
                        </div>
                      )}
                    </div>
                  )}
                  <div className="blog-page-card-content">
                    <div className="blog-page-card-meta">
                      <span className="blog-page-card-date">
                        {formatDate(post.publishedAt)}
                      </span>
                      {post.author && (
                        <span className="blog-page-card-author">
                          {language === "pt-BR" ? "por" : "by"} {post.author.name}
                        </span>
                      )}
                    </div>
                    <h2 className="blog-page-card-title">{post.title}</h2>
                    <p className="blog-page-card-excerpt">{post.excerpt}</p>
                    <span className="blog-page-card-readmore">
                      {language === "pt-BR" ? "Ler mais" : "Read more"} →
                    </span>
                  </div>
                </Link>
              </article>
            ))
          )}
        </div>
      </main>
      <Contact />
      <Footer />
    </>
  );
};

export const query = graphql`
  query BlogPageQuery {
    allSanityPost(sort: { publishedAt: DESC }) {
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
        author {
          name
        }
      }
    }
  }
`;

export default BlogPage;
