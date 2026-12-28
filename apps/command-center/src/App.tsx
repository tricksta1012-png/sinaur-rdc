import { Routes, Route, Navigate } from 'react-router-dom';
import { CCLayout } from './components/CCLayout.js';
import { DashboardPage } from './pages/DashboardPage.js';
import { CrisesPage } from './pages/CrisesPage.js';
import { RegistrePage } from './pages/RegistrePage.js';
import { DistributionsPage } from './pages/DistributionsPage.js';
import { CoordinationPage } from './pages/CoordinationPage.js';
import { RapportsPage } from './pages/RapportsPage.js';
import { StocksPage } from './pages/StocksPage.js';
import { AiPage } from './pages/AiPage.js';
import { ConflitPage } from './pages/ConflitPage.js';
import { RenseignementPage } from './pages/RenseignementPage.js';
import { IdpCheckpointPage } from './pages/IdpCheckpointPage.js';
import { EpidemicPage } from './pages/EpidemicPage.js';
import { EtdPage } from './pages/EtdPage.js';
import { AdminPage } from './pages/AdminPage.js';
import { CartographiePage } from './pages/CartographiePage.js';
import { ResponsablesPage } from './pages/ResponsablesPage.js';
import { PropositionsPage } from './pages/PropositionsPage.js';
import { RuesPage } from './pages/RuesPage.js';
import { ConnaissancePage } from './pages/ConnaissancePage.js';
import { MediaLocalPage } from './pages/MediaLocalPage.js';
import { Agent9Page } from './pages/Agent9Page.js';


export default function App() {
  return (
    <Routes>
      <Route path="/" element={<CCLayout />}>
        <Route index                 element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard"      element={<DashboardPage />} />
        <Route path="ops"            element={<Navigate to="/cartographie" replace />} />
        <Route path="crises"         element={<CrisesPage />} />
        <Route path="registre"       element={<RegistrePage />} />
        <Route path="distributions"  element={<DistributionsPage />} />
        <Route path="coordination"   element={<CoordinationPage />} />
        <Route path="rapports"       element={<RapportsPage />} />
        <Route path="stocks"         element={<StocksPage />} />
        <Route path="ai"             element={<AiPage />} />
        <Route path="conflit"          element={<ConflitPage />} />
        <Route path="renseignement"  element={<RenseignementPage />} />
        <Route path="etd"            element={<EtdPage />} />
        <Route path="idp"            element={<IdpCheckpointPage />} />
        <Route path="epidemie"       element={<EpidemicPage />} />
        <Route path="cartographie"   element={<CartographiePage />} />
        <Route path="responsables"   element={<ResponsablesPage />} />
        <Route path="propositions"   element={<PropositionsPage />} />
        <Route path="rues"           element={<RuesPage />} />
        <Route path="connaissance"   element={<ConnaissancePage />} />
        <Route path="media-local"    element={<MediaLocalPage />} />
        <Route path="agent9"         element={<Agent9Page />} />
        <Route path="admin" element={<AdminPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
