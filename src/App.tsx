import { Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import DetailPage from './pages/DetailPage';
import ListPage from './pages/ListPage';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/item/:id" element={<DetailPage />} />
        <Route path="*" element={<main className="p-6">Không tìm thấy trang.</main>} />
      </Routes>
    </>
  );
}
