import { useEffect, useState } from 'react';
import { supabase, Team, Player, Match, News, Poll } from './lib/supabase';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import PlayersPage from './components/PlayersPage';
import MatchesPage from './components/MatchesPage';
import StatsPage from './components/StatsPage';
import NewsPage from './components/NewsPage';
import EngagePage from './components/EngagePage';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [team, setTeam] = useState<Team | null>(null);
  const [players, setPlayers] = useState<Player[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data: teamData } = await supabase
        .from('teams')
        .select('*')
        .maybeSingle();

      const { data: playersData } = await supabase
        .from('players')
        .select('*')
        .eq('is_active', true)
        .order('name');

      const { data: matchesData } = await supabase
        .from('matches')
        .select('*')
        .order('match_date', { ascending: false });

      const { data: newsData } = await supabase
        .from('news')
        .select('*')
        .order('published_at', { ascending: false });

      const { data: pollsData } = await supabase
        .from('polls')
        .select('*')
        .order('created_at', { ascending: false });

      if (teamData) setTeam(teamData);
      if (playersData) setPlayers(playersData);
      if (matchesData) setMatches(matchesData);
      if (newsData) setNews(newsData);
      if (pollsData) setPolls(pollsData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center h-96">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-900"></div>
        </div>
      );
    }

    switch (activeTab) {
      case 'home':
        return <HomePage team={team} />;
      case 'players':
        return <PlayersPage players={players} />;
      case 'matches':
        return <MatchesPage matches={matches} />;
      case 'stats':
        return <StatsPage team={team} players={players} />;
      case 'news':
        return <NewsPage news={news} />;
      case 'engage':
        return <EngagePage polls={polls} />;
      default:
        return <HomePage team={team} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <footer className="bg-gray-900 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-semibold mb-2">Sunrisers Hyderabad</p>
          <p className="text-gray-400 text-sm">
            © 2024 Sunrisers Hyderabad. All rights reserved. | Orange Army
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
