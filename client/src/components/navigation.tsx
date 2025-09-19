import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import { Moon, Sun, Gamepad2, Home, Brain, Code, Keyboard, Trophy, TrendingUp, Settings, User } from 'lucide-react';

export function Navigation() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();

  const isActive = (path: string) => location === path;

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Gamepad2 className="text-primary-foreground w-4 h-4" />
              </div>
              <span className="text-xl font-bold text-foreground">FunHub</span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/">
                <Button 
                  variant={isActive('/') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-home"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
              </Link>
              <Link href="/quizzes">
                <Button 
                  variant={isActive('/quizzes') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-quizzes"
                >
                  <Brain className="w-4 h-4 mr-2" />
                  Quizzes
                </Button>
              </Link>
              <Link href="/games">
                <Button 
                  variant={isActive('/games') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-games"
                >
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  Games
                </Button>
              </Link>
              <Link href="/challenges">
                <Button 
                  variant={isActive('/challenges') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-challenges"
                >
                  <Code className="w-4 h-4 mr-2" />
                  Challenges
                </Button>
              </Link>
              <Link href="/typing">
                <Button 
                  variant={isActive('/typing') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-typing"
                >
                  <Keyboard className="w-4 h-4 mr-2" />
                  Typing
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button 
                  variant={isActive('/dashboard') ? 'default' : 'ghost'} 
                  size="sm"
                  data-testid="nav-dashboard"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Progress
                </Button>
              </Link>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-4 h-4" />
            </Button>
            <div className="flex items-center space-x-2 bg-secondary rounded-full px-3 py-1">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                <User className="w-3 h-3 text-primary-foreground" />
              </div>
              <span className="text-sm font-medium">Guest</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
