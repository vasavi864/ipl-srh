import { TrendingUp, Target, Activity } from 'lucide-react';
import { Player, Team } from '../lib/supabase';

type StatsPageProps = {
  team: Team | null;
  players: Player[];
};

export default function StatsPage({ team, players }: StatsPageProps) {
  if (!team || players.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  const topRunScorers = [...players]
    .sort((a, b) => b.runs_scored - a.runs_scored)
    .slice(0, 5);

  const topWicketTakers = [...players]
    .filter((p) => p.wickets_taken > 0)
    .sort((a, b) => b.wickets_taken - a.wickets_taken)
    .slice(0, 5);

  const totalRuns = players.reduce((sum, p) => sum + p.runs_scored, 0);
  const totalWickets = players.reduce((sum, p) => sum + p.wickets_taken, 0);
  const totalMatches = players.reduce((sum, p) => sum + p.matches_played, 0);

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Team Statistics</h1>
        <p className="text-lg text-gray-600">Performance metrics and records</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-3xl font-bold">{team.total_wins}</p>
              <p className="text-sm opacity-90">Total Wins</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm">
              Win Rate:{' '}
              <span className="font-bold">
                {((team.total_wins / (team.total_wins + team.total_losses)) * 100).toFixed(1)}%
              </span>
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Target className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-3xl font-bold">{totalRuns.toLocaleString()}</p>
              <p className="text-sm opacity-90">Total Runs</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm">
              Avg per match:{' '}
              <span className="font-bold">{(totalRuns / team.total_wins).toFixed(0)}</span>
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-10 h-10 opacity-80" />
            <div className="text-right">
              <p className="text-3xl font-bold">{totalWickets}</p>
              <p className="text-sm opacity-90">Total Wickets</p>
            </div>
          </div>
          <div className="bg-white/20 rounded-lg p-3">
            <p className="text-sm">
              Avg per match:{' '}
              <span className="font-bold">{(totalWickets / team.total_wins).toFixed(1)}</span>
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <TrendingUp className="w-6 h-6 mr-2 text-orange-600" />
            Top Run Scorers
          </h2>
          <div className="space-y-4">
            {topRunScorers.map((player, index) => (
              <div
                key={player.id}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0
                        ? 'bg-yellow-500'
                        : index === 1
                        ? 'bg-gray-400'
                        : index === 2
                        ? 'bg-orange-600'
                        : 'bg-orange-500'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{player.name}</p>
                    <p className="text-sm text-gray-600">{player.matches_played} matches</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-orange-900">{player.runs_scored}</p>
                  <p className="text-xs text-gray-500">runs</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Activity className="w-6 h-6 mr-2 text-red-600" />
            Top Wicket Takers
          </h2>
          <div className="space-y-4">
            {topWicketTakers.map((player, index) => (
              <div
                key={player.id}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      index === 0
                        ? 'bg-yellow-500'
                        : index === 1
                        ? 'bg-gray-400'
                        : index === 2
                        ? 'bg-orange-600'
                        : 'bg-orange-500'
                    }`}
                  >
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{player.name}</p>
                    <p className="text-sm text-gray-600">{player.matches_played} matches</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-orange-900">{player.wickets_taken}</p>
                  <p className="text-xs text-gray-500">wickets</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Championship History</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[2013, 2015, 2017, 2019, 2020].map((year) => (
            <div
              key={year}
              className="bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-lg p-4 text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <p className="text-3xl font-bold text-gray-900">{year}</p>
              <p className="text-sm text-gray-700 font-semibold">Champion</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
