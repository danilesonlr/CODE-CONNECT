import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Signup.css'

// Image constants from Figma
const imgRectangle1726 = "https://www.figma.com/api/mcp/asset/4f9d3e2e-46c7-49ee-9f74-acd13f573ecd"
const imgGroup = "https://www.figma.com/api/mcp/asset/0e937700-60b2-45b5-92c4-39e90d731a42"
const imgGroup1 = "https://www.figma.com/api/mcp/asset/97dd253d-6cfd-4eb6-b7c8-26e3f44cc68d"
const imgGroup2 = "https://www.figma.com/api/mcp/asset/d08fe96a-8422-4ead-a524-dbe092535105"
const imgGroup3 = "https://www.figma.com/api/mcp/asset/610fa265-6148-4291-8b2e-a585a4c65353"
const imgGroup4 = "https://www.figma.com/api/mcp/asset/896151c8-1744-4cd8-998c-0642d1ceb0ff"
const imgGroup5 = "https://www.figma.com/api/mcp/asset/b417c477-c8c8-4a36-ae76-5d07af7feb0e"
const imgGroup6 = "https://www.figma.com/api/mcp/asset/e192357c-9204-436c-a13b-b9d15b36b699"
const imgVector = "https://www.figma.com/api/mcp/asset/b8054b56-c197-43f4-ae8e-769aed2dccec"
const imgGroup2083 = "https://www.figma.com/api/mcp/asset/39846b6b-fd2e-487d-98dc-9c4aa2e0656e"

export default function Signup() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    rememberMe: false,
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form data:', formData)
    // TODO: Send signup request to API
  }

  return (
    <div className="signup-container">
      {/* Decorative background elements */}
      <div className="decoration decoration-bottom-right">
        <div className="decoration-inner">
          <img alt="" src={imgGroup} className="decoration-img" />
          <img alt="" src={imgGroup1} className="decoration-img" />
        </div>
      </div>

      <div className="decoration decoration-top-left">
        <div className="decoration-inner">
          <img alt="" src={imgGroup2} className="decoration-img" />
          <img alt="" src={imgGroup3} className="decoration-img" />
        </div>
      </div>

      {/* Main content */}
      <div className="signup-card">
        {/* Left side - Image */}
        <div className="signup-image-container">
          <div className="signup-image-wrapper">
            <img alt="CodeConnect Hero" src={imgRectangle1726} className="signup-image" />
            <div className="signup-logo">
              <div className="logo-content">
                <div className="logo-icon">
                  <img alt="" src={imgGroup4} className="logo-img" />
                  <img alt="" src={imgGroup5} className="logo-img" />
                </div>
              </div>
              <img alt="" src={imgGroup6} className="logo-text" />
            </div>
          </div>
        </div>

        {/* Right side - Form */}
        <div className="signup-form-container">
          {/* Header */}
          <div className="form-header">
            <h1 className="form-title">Cadastro</h1>
            <p className="form-subtitle">Olá! Preencha seus dados.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="signup-form">
            {/* Name field */}
            <div className="form-group">
              <label htmlFor="name" className="form-label">Nome</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Nome completo"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            {/* Email field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Digite seu email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>

            {/* Password field */}
            <div className="form-group">
              <label htmlFor="password" className="form-label">Senha</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="••••••"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                required
              />

              {/* Remember me checkbox */}
              <div className="checkbox-group">
                <label htmlFor="rememberMe" className="checkbox-label">
                  <input
                    type="checkbox"
                    id="rememberMe"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="checkbox-input"
                  />
                  <span className="checkbox-text">Lembrar-me</span>
                </label>
              </div>
            </div>

            {/* Submit button */}
            <button type="submit" className="submit-button">
              <span>Cadastrar</span>
              <span className="button-icon">arrow_forward</span>
            </button>
          </form>

          {/* Divider */}
          <div className="divider-section">
            <div className="divider">
              <div className="divider-line"></div>
              <span className="divider-text">ou entre com outras contas</span>
              <div className="divider-line"></div>
            </div>
          </div>

          {/* Social login */}
          <div className="social-login">
            <button type="button" className="social-button github">
              <img alt="GitHub" src={imgVector} className="social-icon" />
              <span className="social-label">Github</span>
            </button>
            <button type="button" className="social-button gmail">
              <img alt="Gmail" src={imgGroup2083} className="social-icon" />
              <span className="social-label">Gmail</span>
            </button>
          </div>

          {/* Login link */}
          <div className="login-link">
            <p className="login-text">Já tem conta?</p>
            <button
              type="button"
              onClick={() => navigate('/login')}
              className="login-anchor"
            >
              <span>Faça seu login!</span>
              <span className="login-icon">login</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
