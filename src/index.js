import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import { Auth0Provider } from '@auth0/auth0-react';
import { BrowserRouter } from 'react-router-dom';
import * as serviceWorker from './serviceWorker';
import Navbar from './Navbar';
import Footer from './Footer';

ReactDOM.render(
  <React.StrictMode>
    <Auth0Provider
      domain="dev-zn3pgkpeuwm5a7w3.us.auth0.com"
      clientId="YXgruPO8hUhB1rUBBxXCb02wAlEg6cXQ"
      authorizationParams={{
        redirect_uri: window.location.origin,
      }}
      cacheLocation="localstorage"     // Keeps login state even after refresh
      useRefreshTokens={true}          // Automatically refreshes tokens
    >
      <BrowserRouter>
        <Navbar />
        <App />
        <Footer />
      </BrowserRouter>
    </Auth0Provider>
  </React.StrictMode>,
  document.getElementById('root')
);

serviceWorker.unregister();
