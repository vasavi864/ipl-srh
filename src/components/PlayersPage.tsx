import { User } from 'lucide-react';
import { Player } from '../lib/supabase';

type PlayersPageProps = {
  players: Player[];
};

export default function PlayersPage({ players }: PlayersPageProps) {
  const roleColors: Record<string, string> = {
    Batsman: 'bg-blue-100 text-blue-800 border-blue-300',
    Bowler: 'bg-red-100 text-red-800 border-red-300',
    'All-rounder': 'bg-green-100 text-green-800 border-green-300',
    'Wicket-keeper': 'bg-purple-100 text-purple-800 border-purple-300',
  };

  if (players.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Team Squad</h1>
        <p className="text-lg text-gray-600">Meet the champions of Mumbai Indians</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {players.map((player) => (
          <div
            key={player.id}
            className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <div className="h-56 bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
              {player.photo_url ? (
                <img
                  src={player.photo_url}
                  alt={player.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User className="w-24 h-24 text-white/50" />
                </div>
              )}
              {player.jersey_number && (
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full w-14 h-14 flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-900">
                    {player.jersey_number}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{player.name}</h3>

              <div className="flex items-center space-x-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    roleColors[player.role] || 'bg-gray-100 text-gray-800 border-gray-300'
                  }`}
                >
                  {player.role}
                </span>
                <span className="text-sm text-gray-600">• {player.country}</span>
              </div>

              <div className="space-y-2 mb-4">
                {player.batting_style && (
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Batting:</span> {player.batting_style}
                  </p>
                )}
                {player.bowling_style && (
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Bowling:</span> {player.bowling_style}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Matches</p>
                  <p className="text-lg font-bold text-gray-900">{player.matches_played}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Runs</p>
                  <p className="text-lg font-bold text-gray-900">{player.runs_scored}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 mb-1">Wickets</p>
                  <p className="text-lg font-bold text-gray-900">{player.wickets_taken}</p>
                </div>
              </div>

              {player.bio && (
                <p className="mt-4 text-sm text-gray-600 line-clamp-3">{player.bio}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
