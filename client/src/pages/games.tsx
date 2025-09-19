import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Gamepad2, 
  Users, 
  Brain, 
  Play,
  Trophy,
  Star,
  Zap,
  Clock
} from 'lucide-react';
import { Link } from 'wouter';

const games = [
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    description: 'Classic strategy game for one or two players',
    category: 'Classic',
    players: '1-2 players',
    icon: '⭕',
    color: 'bg-blue-500',
    difficulty: 'Easy',
    bestScore: 85
  },
  {
    id: 'snake',
    title: 'Snake',
    description: 'Eat food and grow without hitting yourself',
    category: 'Arcade',
    players: '1 player',
    icon: '🐍',
    color: 'bg-green-500',
    difficulty: 'Medium',
    bestScore: 340
  },
  {
    id: 'memory-cards',
    title: 'Memory Cards',
    description: 'Match pairs of cards to test your memory',
    category: 'Brain Training',
    players: '1 player',
    icon: '🃏',
    color: 'bg-purple-500',
    difficulty: 'Medium',
    bestScore: 0
  },
  {
    id: 'rock-paper-scissors',
    title: 'Rock Paper Scissors',
    description: 'Classic hand game against the computer',
    category: 'Classic',
    players: '1 player',
    icon: '✂️',
    color: 'bg-orange-500',
    difficulty: 'Easy',
    bestScore: 12
  },
  {
    id: 'whack-a-mole',
    title: 'Whack-a-Mole',
    description: 'Test your reflexes in this fast-paced game',
    category: 'Arcade',
    players: '1 player',
    icon: '🔨',
    color: 'bg-red-500',
    difficulty: 'Hard',
    bestScore: 0
  },
  {
    id: 'sudoku',
    title: 'Sudoku',
    description: 'Number puzzle to challenge your logic',
    category: 'Brain Training',
    players: '1 player',
    icon: '🔢',
    color: 'bg-indigo-500',
    difficulty: 'Hard',
    bestScore: 0
  },
  {
    id: 'word-scramble',
    title: 'Word Scramble',
    description: 'Unscramble letters to form words',
    category: 'Brain Training',
    players: '1 player',
    icon: '🔤',
    color: 'bg-teal-500',
    difficulty: 'Medium',
    bestScore: 0
  },
  {
    id: 'math-speed-test',
    title: 'Math Speed Test',
    description: 'Solve math problems as fast as you can',
    category: 'Brain Training',
    players: '1 player',
    icon: '➕',
    color: 'bg-yellow-500',
    difficulty: 'Medium',
    bestScore: 45
  }
];

const categories = ['All', 'Classic', 'Arcade', 'Brain Training'];

export default function Games() {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Hard': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatScore = (game: any) => {
    if (game.bestScore === 0) return 'Not played';
    if (game.id === 'snake') return `${game.bestScore} points`;
    if (game.id === 'math-speed-test') return `${game.bestScore} correct`;
    if (game.id === 'rock-paper-scissors') return `${game.bestScore} wins`;
    if (game.id === 'tic-tac-toe') return `${game.bestScore}% win rate`;
    return `${game.bestScore} points`;
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-foreground mb-2">Games</h1>
          <p className="text-muted-foreground">Classic games and brain training challenges</p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card data-testid="stat-games-played">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Games Played</p>
                  <p className="text-2xl font-bold text-foreground">24</p>
                </div>
                <Gamepad2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-high-scores">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Scores</p>
                  <p className="text-2xl font-bold text-foreground">5</p>
                </div>
                <Trophy className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-win-streak">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Win Streak</p>
                  <p className="text-2xl font-bold text-foreground">7</p>
                </div>
                <Zap className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card data-testid="stat-time-played">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Time Played</p>
                  <p className="text-2xl font-bold text-foreground">2h 15m</p>
                </div>
                <Clock className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Games Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {games.map((game, index) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="lesson-card cursor-pointer h-full hover:border-primary/50" data-testid={`game-card-${game.id}`}>
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className={`w-16 h-16 ${game.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                      <span className="text-2xl">{game.icon}</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{game.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{game.description}</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <Badge className={getDifficultyColor(game.difficulty)}>
                        {game.difficulty}
                      </Badge>
                      <span className="text-muted-foreground">{game.players}</span>
                    </div>
                    
                    <div className="text-center py-2 bg-secondary/50 rounded">
                      <p className="text-xs text-muted-foreground">Best Score</p>
                      <p className="text-sm font-medium">{formatScore(game)}</p>
                    </div>
                    
                    <Button className="w-full" data-testid={`play-game-${game.id}`}>
                      <Play className="w-4 h-4 mr-2" />
                      Play Game
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Coming Soon */}
        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>Coming Soon</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border-2 border-dashed border-border rounded-lg">
                  <div className="text-2xl mb-2">🏓</div>
                  <h4 className="font-medium">Pong</h4>
                  <p className="text-sm text-muted-foreground">Classic arcade tennis</p>
                </div>
                <div className="text-center p-4 border-2 border-dashed border-border rounded-lg">
                  <div className="text-2xl mb-2">⚽</div>
                  <h4 className="font-medium">Mini Soccer</h4>
                  <p className="text-sm text-muted-foreground">Two-player soccer game</p>
                </div>
                <div className="text-center p-4 border-2 border-dashed border-border rounded-lg">
                  <div className="text-2xl mb-2">🧩</div>
                  <h4 className="font-medium">15-Puzzle</h4>
                  <p className="text-sm text-muted-foreground">Number sliding puzzle</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}