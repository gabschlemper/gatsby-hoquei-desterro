import type { GatsbyConfig } from "gatsby";

const config: GatsbyConfig = {
  siteMetadata: {
    title: "Hóquei Clube Desterro",
    description: "Clube de Hóquei sobre a Grama de Florianópolis - 53 títulos e mais de 20 anos de história",
    siteUrl: "https://www.hoqueidesterro.com.br",
  },
  plugins: [
    "gatsby-plugin-image",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-sanity",
      options: {
        projectId: process.env.GATSBY_SANITY_PROJECT_ID || "jnm4yhjy",
        dataset: process.env.GATSBY_SANITY_DATASET || "production",
        watchMode: true,
      },
    },
  ],
};

export default config;
