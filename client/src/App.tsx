import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import DashboardLayout from "./components/DashboardLayout";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import Simulate from "./pages/Simulate";
import Results from "./pages/Results";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Saved from "./pages/Saved";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import AuthPage from "./pages/AuthPage";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function Protected({ children }: { children: React.ReactNode }) { return <DashboardLayout>{children}</DashboardLayout>; }

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/login"><AuthPage mode="login" /></Route>
    <Route path="/register"><AuthPage mode="register" /></Route>
    <Route path="/about"><About /></Route>
    <Route path="/simulate"><Simulate /></Route>
    <Route path="/simulation/:id"><Results /></Route>
    <Route path="/dashboard"><Protected><Dashboard /></Protected></Route>
    <Route path="/history"><Protected><History /></Protected></Route>
    <Route path="/saved"><Protected><Saved /></Protected></Route>
    <Route path="/profile"><Protected><Profile /></Protected></Route>
    <Route path="/settings"><Protected><Settings /></Protected></Route>
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><Router /></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
