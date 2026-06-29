import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout/Layout';
import Home from '../pages/Home/Home';
import Squares from '../pages/Squares/Squares';
import Cubes from '../pages/Cubes/Cubes';
import Factorials from '../pages/Factorials/Factorials';
import Tables from '../pages/Tables/Tables';
import Hybrid from '../pages/Hybrid/Hybrid';
import AlphabetPositioning from '../pages/AlphabetPositioning/AlphabetPositioning';
import Test from '../pages/Test/Test';
import Result from '../pages/Result/Result';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/squares" element={<Squares />} />
        <Route path="/cubes" element={<Cubes />} />
        <Route path="/factorials" element={<Factorials />} />
        <Route path="/tables" element={<Tables />} />
        <Route path="/hybrid" element={<Hybrid />} />
        <Route path="/alphabet" element={<AlphabetPositioning />} />

        {/* Internal Routes (not in navbar) */}
        <Route path="/test" element={<Test />} />
        <Route path="/result" element={<Result />} />
      </Route>
    </Routes>
  );
}
