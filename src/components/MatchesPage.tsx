import { Calendar, MapPin, Award } from 'lucide-react';
import { Match } from '../lib/supabase';

type MatchesPageProps = {
  matches: Match[];
};

export default function MatchesPage({ matches }: MatchesPageProps) {
  if (matches.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const sortedMatches = [...matches].sort(
    (a, b) => new Date(b.match_date).getTime() - new Date(a.match_date).getTime()
  );

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Match Schedule & Results</h1>
        <p className="text-lg text-gray-600">Recent matches and upcoming fixtures</p>
      </div>

      <div className="space-y-4">
        {sortedMatches.map((match) => (
          <div
            key={match.id}
            className={`bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow ${
              match.result === 'won'
                ? 'border-l-4 border-green-500'
                : match.result === 'lost'
                ? 'border-l-4 border-red-500'
                : 'border-l-4 border-gray-400'
            }`}
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                        match.match_type === 'final'
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                          : match.match_type === 'playoff'
                          ? 'bg-orange-100 text-orange-800 border border-orange-300'
                          : 'bg-blue-100 text-blue-800 border border-blue-300'
                      }`}
                    >
                      {match.match_type}
                    </span>
                    {match.result && (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${
                          match.result === 'won'
                            ? 'bg-green-100 text-green-800'
                            : match.result === 'lost'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {match.result}
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    Mumbai Indians vs {match.opponent}
                  </h3>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{formatDate(match.match_date)}</span>
                    </div>
                    {match.venue && (
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{match.venue}</span>
                      </div>
                    )}
                  </div>
                </div>

                {match.team_score && match.opponent_score && (
                  <div className="lg:w-64">
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-900">MI</span>
                        <span className="text-lg font-bold text-blue-900">
                          {match.team_score}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-gray-900">
                          {match.opponent.split(' ').map((word) => word[0]).join('')}
                        </span>
                        <span className="text-lg font-bold text-gray-700">
                          {match.opponent_score}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {match.man_of_match && (
                <div className="mt-4 pt-4 border-t border-gray-200 flex items-center space-x-2">
                  <Award className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm text-gray-700">
                    <span className="font-semibold">Man of the Match:</span> {match.man_of_match}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
