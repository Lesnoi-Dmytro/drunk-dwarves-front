import Layout from '@/components/shared/Layout/Layout';
import GamesList from '@/pages/GamesList/GamesList';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router';

const AppRoutes = () => {
  return (
    <Router>
      <Routes>
        <Route path="/games" element={<Layout />}>
          <Route index element={<GamesList />} />
        </Route>
        <Route path="*" element={<Navigate to="/games" replace={true} />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
