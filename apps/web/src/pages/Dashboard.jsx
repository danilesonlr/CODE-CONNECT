import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import '../styles/Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <div className="dashboard-title-section">
          <h1 className="dashboard-title">Bem-vindo!</h1>
          <p className="dashboard-subtitle">CODE-CONNECT Dashboard</p>
        </div>
        <button onClick={handleLogout} className="logout-button">
          <span className="logout-icon">logout</span>
          <span>Sair</span>
        </button>
      </div>

      <div className="dashboard-card">
        <div className="user-info-section">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="user-details">
            <h2 className="user-name">{user?.name || 'Usuário'}</h2>
            <p className="user-email">{user?.email}</p>
            <p className="user-id-label">ID: {user?.id}</p>
          </div>
        </div>

        <div className="user-stats">
          <div className="stat-item">
            <span className="stat-label">Status</span>
            <span className="stat-value online">Ativo</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Acesso</span>
            <span className="stat-value">Autenticado</span>
          </div>
        </div>
      </div>

      <div className="dashboard-info">
        <p>
          ✨ Você está autenticado e pode acessar todos os recursos do sistema!
        </p>
      </div>
    </div>
  )
}
