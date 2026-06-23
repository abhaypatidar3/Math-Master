import { BrowserRouter } from 'react-router-dom';
import { TestProvider } from './contexts/TestContext';
import AppRoutes from './routes/AppRoutes';

/* Import global styles */
import './styles/global.css';
import './styles/glass.css';
import './styles/animations.css';

export default function App() {
  return (
    <BrowserRouter>
      <TestProvider>
        <AppRoutes />
      </TestProvider>
    </BrowserRouter>
  );
}
