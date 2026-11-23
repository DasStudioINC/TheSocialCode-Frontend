import { Routes, Route, Navigate } from 'react-router-dom';


export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/loans" replace />} />
    <Route path="/loans" element={<LoanDetailPage />} />
    <Route path="/members" element={<MemberListPage />} />
    <Route path="/collection" element={<CollectionPage />} />
    <Route path="*" element={<p>Page not found</p>} />
  </Routes>
);