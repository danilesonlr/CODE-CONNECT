# Pages Directory

This directory contains page-level components for the CodeConnect web application.

## Signup Page (`Signup.jsx`)

The signup page component provides a user registration form with the following features:

### Features
- **Form Fields**:
  - Full Name (required)
  - Email (required)
  - Password (required)
  - Remember Me checkbox

- **Social Authentication**:
  - GitHub login button
  - Gmail login button

- **Design**:
  - Responsive layout (desktop, tablet, mobile)
  - Dark theme with green accent color (#81FE88)
  - Side-by-side layout on desktop with hero image
  - Stacked layout on mobile/tablet

### Styling
- Uses CSS custom properties for design tokens
- Fully responsive with mobile-first approach
- Follows the design system colors and typography from Figma

### Form Handling
The component uses React `useState` to manage form state:
- `name`: User's full name
- `email`: User's email address
- `password`: User's password
- `rememberMe`: Remember me checkbox state

### Integration
- Form submission logs data to console (TODO: Integrate with API)
- Social login buttons are placeholders (TODO: Implement OAuth)
- Login link redirects to `/login` page (TODO: Set up routing)

### Responsive Breakpoints
- **Desktop**: Full layout with side image
- **Tablet (1024px)**: Stack form and image vertically
- **Mobile (640px)**: Hide image, optimize form layout

## Future Improvements
- [ ] Integrate with backend API for user registration
- [ ] Implement OAuth for GitHub and Gmail login
- [ ] Add form validation and error messages
- [ ] Add loading states and success feedback
- [ ] Implement React Router for navigation
- [ ] Add password strength indicator
- [ ] Implement email verification flow
