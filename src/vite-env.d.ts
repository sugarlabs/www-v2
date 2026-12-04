/// <reference types="vite/client" />

declare module 'virtual:posts-index' {
  const index: {
    id: string;
    frontmatter: Record<string, string | string[]>;
  }[];
  export default index;
}
