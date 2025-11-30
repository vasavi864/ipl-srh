import { Clock, User, Tag } from 'lucide-react';
import { News } from '../lib/supabase';

type NewsPageProps = {
  news: News[];
};

export default function NewsPage({ news }: NewsPageProps) {
  if (news.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);

    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return date.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
    }
  };

  const categoryColors: Record<string, string> = {
    'match-report': 'bg-blue-100 text-blue-800 border-blue-300',
    transfer: 'bg-green-100 text-green-800 border-green-300',
    injury: 'bg-red-100 text-red-800 border-red-300',
    general: 'bg-gray-100 text-gray-800 border-gray-300',
  };

  const sortedNews = [...news].sort(
    (a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
  );

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Latest News</h1>
        <p className="text-lg text-gray-600">Stay updated with Mumbai Indians</p>
      </div>

      {sortedNews[0] && (
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8 hover:shadow-2xl transition-shadow">
          <div className="md:flex">
            <div className="md:w-1/2 h-64 md:h-auto">
              {sortedNews[0].image_url ? (
                <img
                  src={sortedNews[0].image_url}
                  alt={sortedNews[0].title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-700"></div>
              )}
            </div>
            <div className="md:w-1/2 p-8">
              <div className="flex items-center space-x-3 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase border ${
                    categoryColors[sortedNews[0].category] || categoryColors.general
                  }`}
                >
                  {sortedNews[0].category}
                </span>
                <span className="text-sm text-gray-500">{formatDate(sortedNews[0].published_at)}</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">{sortedNews[0].title}</h2>
              <p className="text-gray-700 mb-4 leading-relaxed">{sortedNews[0].content}</p>
              {sortedNews[0].author && (
                <div className="flex items-center text-sm text-gray-600">
                  <User className="w-4 h-4 mr-1" />
                  <span>By {sortedNews[0].author}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {sortedNews.slice(1).map((article) => (
          <div
            key={article.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            {article.image_url && (
              <div className="h-48 overflow-hidden">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold uppercase border ${
                    categoryColors[article.category] || categoryColors.general
                  }`}
                >
                  {article.category}
                </span>
                <div className="flex items-center text-xs text-gray-500">
                  <Clock className="w-3 h-3 mr-1" />
                  {formatDate(article.published_at)}
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                {article.title}
              </h3>

              <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">{article.content}</p>

              {article.author && (
                <div className="flex items-center text-sm text-gray-600 pt-3 border-t border-gray-200">
                  <User className="w-4 h-4 mr-1" />
                  <span>By {article.author}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
