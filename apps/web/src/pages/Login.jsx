import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

// Image constants from Figma
const imgRectangle1726 = "https://www.figma.com/api/mcp/asset/bc32dd9a-60fa-44a2-a960-db089c035a97"
const imgGroup = "https://www.figma.com/api/mcp/asset/c7ae793e-acbb-4a7d-a47b-0daaccea8363"
const imgGroup1 = "https://www.figma.com/api/mcp/asset/2c26d69e-e899-4b51-b2cf-2dc0bfaf24ad"
const imgGroup2 = "https://www.figma.com/api/mcp/asset/0a5fd9c3-9576-43f7-9403-abb381d54de5"
const imgGroup3 = "https://www.figma.com/api/mcp/asset/7294530b-bc22-4ba4-b1c6-8a6e634bb6ea"
const imgGroup4 = "https://www.figma.com/api/mcp/asset/386d3faa-e9ac-442f-a10f-77c2a924df89"
const imgGroup5 = "https://www.figma.com/api/mcp/asset/08b7b53e-f379-40e9-ac94-d5807f422fa8"
const imgGroup6 = "https://www.figma.com/api/mcp/asset/b0c0b25a-958e-4a2a-94ef-0fa78f462b4b"
const imgVector = "https://www.figma.com/api/mcp/asset/83a68ae3-acb4-4802-a981-6ac9aa35bf9f"
const imgGroup2083 = "https://www.figma.com/api/mcp/asset/71553c4e-b5c5-449e-ba83-2c915b5cb08b"

export default function Login() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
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
    // TODO: Send login request to API
  }

  return (
    <div className="login-container">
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
      <div className="login-card">
        {/* Left side - Image */}
        <div className="login-image-container">
          <div className="login-image-wrapper">
            <img alt="CodeConnect Hero" src={imgRectangle1726} className="login-image" />
            <div className="login-logo">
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
        <div className="login-form-container">
          {/* Header */}
          <div className="form-header">
            <h1 className="form-title">Login</h1>
            <p className="form-subtitle">Boas-vindas! Faça seu login.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {/* Email field */}
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email ou usuário</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="usuario123"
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

              {/* Remember me and Forgot password */}
              <div className="password-footer">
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
                <a href="/forgot-password" className="forgot-password-link">
                  Esqueci a senha
                </a>
              </div>
            </div>

            {/* Submit button */}
            <button type="submit" className="submit-button">
              <span>Login</span>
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

          {/* Sign up link */}
          <div className="signup-link">
            <p className="signup-text">Ainda não tem conta?</p>
            <button
              type="button"
              onClick={() => navigate('/signup')}
              className="signup-anchor"
            >
              <span>Crie seu cadastro!</span>
              <span className="signup-icon">assignment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
