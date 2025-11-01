import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'  //importing BrowserRouter for routing, for navigation between different pages
import { GoogleOAuthProvider } from '@react-oauth/google';  //importing GoogleOAuthProvider to enable Google OAuth functionality for sign-in with Google

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_APP_GOOGLE_CLIENT_ID}> //providing the client ID from environment variables
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </GoogleOAuthProvider>
  </StrictMode>,
)
