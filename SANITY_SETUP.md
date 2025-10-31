# Quick Start Guide - Sanity CMS Integration

## ✅ What's Been Done

1. ✅ Blog section component added to homepage
2. ✅ Blog listing page created (`/blog`)
3. ✅ Sanity dependencies installed
4. ✅ Gatsby configured for Sanity integration
5. ✅ Sanity Studio created with complete schema
6. ✅ GraphQL queries set up for blog posts

## 🎯 Next Steps to Get Started

### Step 1: Create Your Sanity Project

1. Go to [https://www.sanity.io/manage](https://www.sanity.io/manage)
2. Click "Create Project"
3. Choose a name: "Hoquei Clube Desterro"
4. Copy your **Project ID**

### Step 2: Configure Environment Variables

Create a `.env` file in the project root:

```bash
GATSBY_SANITY_PROJECT_ID=your-project-id-here
GATSBY_SANITY_DATASET=production
SANITY_TOKEN=your-token-here
```

Create a `.env` file in the `studio` folder:

```bash
SANITY_STUDIO_PROJECT_ID=your-project-id-here
aSANITY_STUDIO_DATASET=production
```

### Step 3: Get Your Sanity Token

1. Go to [https://www.sanity.io/manage](https://www.sanity.io/manage)
2. Select your project
3. Go to "API" → "Tokens"
4. Click "Add API token"
5. Name it "Gatsby Website"
6. Set permissions to "Editor"
7. Copy the token and add it to your `.env` file

### Step 4: Start Sanity Studio

```bash
cd studio
npm run dev
```

Sanity Studio will open at **http://localhost:3333**

### Step 5: Create Content

In Sanity Studio:

1. **Create a Category**:
   - Click "+ New Category"
   - Title: "Treinos" (or "Training")
   - Slug: "treinos" (click Generate)
   - Save & Publish

2. **Create an Author**:
   - Click "+ New Author"
   - Name: Your name
   - Slug: Click Generate
   - Optionally add a photo
   - Save & Publish

3. **Create Your First Blog Post**:
   - Click "+ New Post"
   - Title: "Início da Temporada 2025"
   - Slug: Click Generate
   - Author: Select the author you created
   - Main Image: Upload a photo
   - Categories: Select "Treinos"
   - Published at: Choose today's date
   - Excerpt: Write a short description (max 200 chars)
   - Body: Write your blog content
   - Language: Select "pt-BR"
   - Save & Publish

### Step 6: Start Gatsby Dev Server

In a new terminal (keep Sanity Studio running):

```bash
npm run develop
```

Open **http://localhost:8000** and you'll see your blog post!

## 📝 Creating Bilingual Content

To support both Portuguese and English:

1. Create a post in Portuguese with `language: pt-BR`
2. Create another post with the same content translated
3. Set `language: en-US` for the English version
4. Users will see posts in their selected language

## 🎨 Blog Features

- **Homepage Section**: Shows 3 latest posts
- **Blog Page** (`/blog`): Shows all posts
- **Language Filtering**: Automatically shows posts in the selected language
- **Categories**: Organize posts by topic
- **Rich Text Editor**: Full formatting support
- **Image Support**: Upload and display images
- **SEO-Friendly**: Automatic slug generation

## 🚀 Publishing Workflow

1. Write content in Sanity Studio
2. Click "Publish"
3. Gatsby will automatically fetch the new content
4. Refresh your browser to see updates

## 💡 Tips

- Create categories first (Treinos, Competições, Equipe, etc.)
- Use descriptive slugs for SEO
- Keep excerpts under 200 characters
- Upload high-quality images (recommended: 1200x630px)
- Set the correct language for each post
- Use the "Published at" date to control post ordering

## 🐛 Troubleshooting

**"No posts showing"**
- Make sure your `.env` variables are correct
- Restart Gatsby dev server after changing `.env`
- Check that posts are published (not drafts)
- Verify the language setting matches your site language

**"Can't connect to Sanity"**
- Check your Project ID is correct
- Verify your token has Editor permissions
- Make sure CORS is configured in Sanity project settings

**GraphQL errors**
- Run `npm run clean` and then `npm run develop`
- Check that `gatsby-source-sanity` is properly configured

## 📚 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [Gatsby + Sanity Guide](https://www.sanity.io/guides/sanity-gatsby-blog)
- [Schema Types Reference](https://www.sanity.io/docs/schema-types)

## 🎉 You're All Set!

Your blog is now powered by Sanity CMS. You can manage all content through the beautiful Sanity Studio interface at http://localhost:3333

Happy blogging! 🏒
