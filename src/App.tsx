import { AppBar } from './components/layout/AppBar';
import { DashboardGrid } from './features/dashboard/DashboardGrid';

function App() {
  return (
    <div className="app-layout">
      <AppBar />
      <DashboardGrid />
    </div>
  );
}

export default App;
