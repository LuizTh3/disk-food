import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles/theme.css'
import './styles/fonts.css'
import './styles/admin-theme.css'
import HomePage from './pages/HomePage'
import PerfilPage from './pages/PerfilPage'
import AdminPage from './pages/AdminPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminPedidosPage from './pages/AdminPedidosPage'
import { AdminMesasPage } from './pages/admin/AdminMesasPage'
import { AdminMaintenancePage } from './pages/admin/AdminMaintenancePage'
import { ConfiguracoesPage } from './pages/admin/ConfiguracoesPage'
import { AdminProtectedRoute } from './components/admin/AdminProtectedRoute'
import CategoriaList from './components/admin/CategoriaList'
import ProdutoList from './components/admin/ProdutoList'
import { OrderHistory } from './components/OrderHistory'
import { OrderDetail } from './components/OrderDetail'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/perfil" element={<PerfilPage />} />
        <Route path="/pedidos" element={<OrderHistory />} />
        <Route path="/pedidos/:id" element={<OrderDetail />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminProtectedRoute />}>
          <Route element={<AdminPage />}>
            <Route index element={<AdminMaintenancePage />} />
            <Route path="configuracoes" element={<ConfiguracoesPage />} />
            <Route path="categorias" element={<CategoriaList />} />
            <Route path="produtos" element={<ProdutoList />} />
            <Route path="pedidos" element={<AdminPedidosPage />} />
            <Route path="mesas" element={<AdminMesasPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
