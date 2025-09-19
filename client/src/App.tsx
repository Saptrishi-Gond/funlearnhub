import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import NotFound from "@/pages/not-found";
import FunHub from "@/pages/typing-home"; // Renamed to FunHub
import Quizzes from "@/pages/quizzes";
import Games from "@/pages/games";
import Challenges from "@/pages/challenges";
import DailyChallenge from "@/pages/daily";
import LessonBrowser from "@/pages/lesson-browser";
import LessonPlayer from "@/pages/lesson-player";
import Dashboard from "@/pages/dashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={FunHub} />
      <Route path="/quizzes" component={Quizzes} />
      <Route path="/games" component={Games} />
      <Route path="/challenges" component={Challenges} />
      <Route path="/daily" component={DailyChallenge} />
      <Route path="/typing" component={LessonBrowser} />
      <Route path="/lesson/:id" component={LessonPlayer} />
      <Route path="/dashboard" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="funhub-theme">
        <TooltipProvider>
          <div className="min-h-screen bg-background text-foreground">
            <Navigation />
            <Router />
            <Toaster />
          </div>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
