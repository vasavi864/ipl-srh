import { BarChart3, Twitter, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { Poll } from '../lib/supabase';
import { useState } from 'react';

type EngagePageProps = {
  polls: Poll[];
};

export default function EngagePage({ polls }: EngagePageProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});

  const activePoll = polls.find((p) => p.is_active);

  const handleVote = (pollId: string, option: string) => {
    setSelectedOptions({ ...selectedOptions, [pollId]: option });
  };

  const getTotalVotes = (poll: Poll) => {
    return poll.votes.reduce((sum, v) => sum + v.count, 0);
  };

  const getPercentage = (poll: Poll, option: string) => {
    const totalVotes = getTotalVotes(poll);
    if (totalVotes === 0) return 0;
    const vote = poll.votes.find((v) => v.option === option);
    return ((vote?.count || 0) / totalVotes) * 100;
  };

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Fan Zone</h1>
        <p className="text-lg text-gray-600">Connect, engage, and show your support</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <BarChart3 className="w-6 h-6 mr-2 text-orange-600" />
            Fan Polls
          </h2>

          {activePoll ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{activePoll.question}</h3>

                <div className="space-y-3">
                  {activePoll.options.map((option) => {
                    const percentage = getPercentage(activePoll, option);
                    const isSelected = selectedOptions[activePoll.id] === option;

                    return (
                      <button
                        key={option}
                        onClick={() => handleVote(activePoll.id, option)}
                        className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                          isSelected
                            ? 'border-orange-500 bg-orange-50'
                            : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-gray-900">{option}</span>
                          <span className="text-sm font-semibold text-orange-600">
                            {percentage.toFixed(1)}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {activePoll.votes.find((v) => v.option === option)?.count || 0} votes
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 text-sm text-gray-500 text-center">
                  Total votes: {getTotalVotes(activePoll).toLocaleString()}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-gray-600">No active polls at the moment. Check back soon!</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <MessageCircle className="w-6 h-6 mr-2 text-orange-600" />
            Connect With Us
          </h2>

          <div className="space-y-4">
            <a
              href="https://twitter.com/sunrisershyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-orange-400 to-orange-500 text-white hover:from-orange-500 hover:to-orange-600 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <Twitter className="w-8 h-8" />
              <div>
                <p className="font-semibold">Follow us on Twitter</p>
                <p className="text-sm text-orange-100">@sunrisershyderabad</p>
              </div>
            </a>

            <a
              href="https://facebook.com/sunrisershyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-orange-600 to-orange-700 text-white hover:from-orange-700 hover:to-orange-800 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <Facebook className="w-8 h-8" />
              <div>
                <p className="font-semibold">Like us on Facebook</p>
                <p className="text-sm text-orange-100">Sunrisers Hyderabad</p>
              </div>
            </a>

            <a
              href="https://instagram.com/sunrisershyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-4 p-4 rounded-lg bg-gradient-to-r from-orange-500 to-red-600 text-white hover:from-orange-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              <Instagram className="w-8 h-8" />
              <div>
                <p className="font-semibold">Follow us on Instagram</p>
                <p className="text-sm text-orange-100">@sunrisershyderabad</p>
              </div>
            </a>
          </div>

          <div className="mt-8 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Join the Conversation</h3>
            <p className="text-gray-700 mb-4">
              Use these hashtags to connect with fellow SRH fans and get featured on our social media!
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-semibold">
                #SunrisersRising
              </span>
              <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-semibold">
                #OrangeArmy
              </span>
              <span className="px-3 py-1 bg-orange-600 text-white rounded-full text-sm font-semibold">
                #SRHForever
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-orange-600 to-orange-800 rounded-xl shadow-xl p-8 text-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Become a Super Fan</h2>
          <p className="text-lg text-orange-100 mb-6">
            Get exclusive updates, behind-the-scenes content, and early access to tickets
          </p>
          <button className="bg-white text-orange-900 px-8 py-3 rounded-lg font-bold text-lg hover:bg-orange-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
            Join the SRH Family
          </button>
        </div>
      </div>
    </div>
  );
}
