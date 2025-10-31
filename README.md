# Hóquei Clube Desterro - Gatsby Website

Modern, bilingual website for Hóquei Clube Desterro built with Gatsby, React, TypeScript, and Sanity CMS.

## 🚀 Features

- ⚡ **Static Site Generation** with Gatsby for optimal performance
- 🎨 **Modern Design** with light/dark mode toggle
- 🌍 **Bilingual Support** (Portuguese/English)
- 📝 **Blog with Sanity CMS** for easy content management
- 📱 **Fully Responsive** design
- 🏆 **Championship Timeline** showcasing 53 titles
- 🎯 **TypeScript** for type safety

## 📦 Tech Stack

- **Framework**: Gatsby 5.x
- **UI**: React 18.x
- **Language**: TypeScript 5.x
- **CMS**: Sanity.io
- **Styling**: CSS Modules with Custom Properties

## 🛠️ Setup

### Prerequisites

- Node.js 18+ and npm
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/gabschlemper/gatsby-hoquei-desterro.git
   cd gatsby-hoquei-desterro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Sanity Studio**
   ```bash
   cd studio
   npm install
   ```

## 🎯 Sanity CMS Setup

### 1. Create a Sanity Project

Visit [sanity.io](https://www.sanity.io) and create a new project, or use the CLI:

```bash
cd studio
npx sanity init
```

Follow the prompts to create a new project.

### 2. Configure Environment Variables

Create `.env` files in both the root and `studio` directories:

**Root `.env`:**
```bash
GATSBY_SANITY_PROJECT_ID=your-sanity-project-id
GATSBY_SANITY_DATASET=production
SANITY_TOKEN=your-sanity-token
```

**Studio `.env`:**
```bash
SANITY_STUDIO_PROJECT_ID=your-sanity-project-id
SANITY_STUDIO_DATASET=production
```

### 3. Start Sanity Studio

```bash
cd studio
npm run dev
```

Sanity Studio will open at `http://localhost:3333`

### 4. Create Initial Content

In Sanity Studio:

1. **Create Categories** (e.g., "Treinos", "Competições", "Equipe")
2. **Create an Author** (your name)
3. **Create Blog Posts**:
   - Add title, slug, excerpt
   - Upload main image
   - Write content using the rich text editor
   - Select category
   - Set language (pt-BR or en-US)
   - Publish!

## 🚀 Development

### Start Gatsby Development Server

```bash
npm run develop
```

Your site will be available at `http://localhost:8000`

GraphQL Explorer: `http://localhost:8000/___graphql`

### Build for Production

```bash
npm run build
```

### Serve Production Build

```bash
npm run serve
```

## 📁 Project Structure

```
gatsby-hoquei-desterro/
├── src/
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Titles.tsx
│   │   ├── Blog.tsx      # Blog section (homepage)
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   ├── context/          # React Context providers
│   │   ├── ThemeContext.tsx
│   │   └── LanguageContext.tsx
│   ├── data/            # Static data
│   │   └── titles.ts    # Championship data
│   ├── pages/           # Gatsby pages
│   │   ├── index.tsx    # Homepage
│   │   └── blog.tsx     # Blog listing page
│   ├── styles/          # CSS files
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── blog.css
│   │   └── ...
│   └── types/           # TypeScript types
├── studio/              # Sanity Studio
│   ├── schemas/         # Content schemas
│   │   ├── post.ts
│   │   ├── author.ts
│   │   ├── category.ts
│   │   └── blockContent.ts
│   ├── sanity.config.ts
│   └── sanity.cli.ts
├── static/              # Static assets (images, etc.)
├── gatsby-config.ts     # Gatsby configuration
└── package.json
```

## 📝 Content Management

### Blog Posts

Blog posts are managed through Sanity Studio and support:

- **Title & Slug**: SEO-friendly URLs
- **Excerpt**: Short description (max 200 chars)
- **Main Image**: Featured image with alt text
- **Rich Text Content**: Full blog post with formatting
- **Categories**: Organize posts by topic
- **Author**: Attribution
- **Language**: pt-BR or en-US
- **Published Date**: Control visibility and ordering

### Bilingual Content

To create bilingual blog posts:

1. Create a post in Portuguese (`pt-BR`)
2. Duplicate it and change the language to English (`en-US`)
3. Translate the content

## 🎨 Customization

### Theme Colors

Edit `src/styles/global.css` to customize colors:

```css
:root {
  --accent-primary: #f63e02;  /* Primary orange */
  --accent-secondary: #ff6b35; /* Secondary orange */
  /* ... more variables */
}
```

## 🚢 Deployment

### Deploy to Netlify

1. Push code to GitHub
2. Connect repository to Netlify
3. Add environment variables in Netlify dashboard
4. Deploy!

Build command: `npm run build`
Publish directory: `public`

### Deploy Sanity Studio

```bash
cd studio
npm run build
```

Then deploy the `studio/dist` folder to your hosting provider, or use Sanity's hosting:

```bash
cd studio
npx sanity deploy
```

## 📚 GraphQL Queries

### Query Blog Posts

```graphql
query {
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
    }
  }
}
```

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📄 License

MIT License - feel free to use this project for your own club or organization.

## 🏆 Acknowledgments

- Hóquei Clube Desterro for 21+ years of field hockey excellence
- All the athletes, coaches, and supporters
- 53 championships and counting!

## 📞 Contact

Visit us at [Hóquei Clube Desterro](https://www.hoqueidesterro.com.br)
