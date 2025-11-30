import { Trophy, MapPin, Users, Award } from 'lucide-react';
import { Team } from '../lib/supabase';

type HomePageProps = {
  team: Team | null;
};

export default function HomePage({ team }: HomePageProps) {
  if (!team) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div
        className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: `linear-gradient(135deg, ${team.primary_color} 0%, ${team.secondary_color} 100%)`,
        }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative h-full flex flex-col justify-center items-center text-white px-6 text-center">
          <Trophy className="w-20 h-20 mb-4 text-yellow-400 animate-pulse" />
          <h1 className="text-5xl md:text-6xl font-bold mb-3">{team.name}</h1>
          <p className="text-2xl md:text-3xl font-semibold mb-2">
            {team.championships_won}x IPL Champions
          </p>
          <p className="text-lg md:text-xl text-gray-200">
            Dominating Since {team.founded_year}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-orange-600 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="bg-orange-100 p-3 rounded-lg">
              <Trophy className="w-8 h-8 text-orange-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Championships</p>
              <p className="text-3xl font-bold text-gray-900">{team.championships_won}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-green-600 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="bg-green-100 p-3 rounded-lg">
              <Award className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Wins</p>
              <p className="text-3xl font-bold text-gray-900">{team.total_wins}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-red-600 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="bg-red-100 p-3 rounded-lg">
              <Users className="w-8 h-8 text-red-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Captain</p>
              <p className="text-xl font-bold text-gray-900">{team.captain}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border-t-4 border-purple-600 hover:shadow-xl transition-shadow">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-100 p-3 rounded-lg">
              <MapPin className="w-8 h-8 text-purple-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Home Ground</p>
              <p className="text-lg font-bold text-gray-900">{team.home_ground}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">About the Team</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-semibold text-orange-900 mb-3">Team Leadership</h3>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Captain:</span> {team.captain}
              </p>
              <p>
                <span className="font-semibold">Coach:</span> {team.coach}
              </p>
              <p>
                <span className="font-semibold">Founded:</span> {team.founded_year}
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold text-orange-900 mb-3">Team Record</h3>
            <div className="space-y-2 text-gray-700">
              <p>
                <span className="font-semibold">Matches Won:</span> {team.total_wins}
              </p>
              <p>
                <span className="font-semibold">Matches Lost:</span> {team.total_losses}
              </p>
              <p>
                <span className="font-semibold">Win Rate:</span>{' '}
                {((team.total_wins / (team.total_wins + team.total_losses)) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Legacy of Excellence</h2>
        <p className="text-gray-700 leading-relaxed text-lg">
          Sunrisers Hyderabad has established itself as a competitive force in IPL cricket, winning the
          championship in 2016. Based at the iconic {team.home_ground}, SRH continues to maintain high standards
          of competitive cricket. Under the leadership of captain {team.captain} and coach {team.coach}, the team
          brings a perfect blend of international talent and Indian expertise. Known for their strategic acumen and
          consistent performances, Sunrisers Hyderabad represents a team built for success.
        </p>
      </div>
    </div>
  );
}
