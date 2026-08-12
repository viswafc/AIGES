import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { FleetOverview } from './pages/FleetOverview';
import { AircraftDetail } from './pages/AircraftDetail';
import { DigitalTwin } from './pages/DigitalTwin';
import { AlertsAndWorkOrders } from './pages/AlertsAndWorkOrders';
import { AIMaintenanceAssistant } from './pages/AIMaintenanceAssistant';
import { FleetAnalytics } from './pages/FleetAnalytics';
import { Architecture } from './pages/Architecture';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<FleetOverview />} />
          <Route path="aircraft/:id" element={<AircraftDetail />} />
          <Route path="twin" element={<DigitalTwin />} />
          <Route path="alerts" element={<AlertsAndWorkOrders />} />
          <Route path="assistant" element={<AIMaintenanceAssistant />} />
          <Route path="analytics" element={<FleetAnalytics />} />
          <Route path="architecture" element={<Architecture />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
