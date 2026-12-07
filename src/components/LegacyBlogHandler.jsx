import { Navigate, useParams } from 'react-router-dom';
import { blogCategories, getArticleBySlug, getBlogPath } from '../data/blogData.js';
import NotFound from '../pages/NotFound.jsx';

export default function LegacyBlogHandler() {
  const { slug } = useParams();
  if (blogCategories.some((c) => c.id !== 'all' && c.id === slug)) {
    return <Navigate to={`/blog?category=${slug}`} replace />;
  }
  const article = getArticleBySlug(slug);
  if (article) {
    return <Navigate to={getBlogPath(article)} replace />;
  }
  return <NotFound />;
}
