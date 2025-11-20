import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";
import { GiHamburgerMenu } from "react-icons/gi";
import { useAuth0 } from "@auth0/auth0-react";

const Navbar = () => {
  const { loginWithRedirect, isAuthenticated, logout, user } = useAuth0();
  const [pathURL, setPath] = useState(window.location.pathname);
  const navigate = useNavigate();
  const [showMediaIcons, setShowMediaIcons] = useState(false);

  let path = process.env.REACT_APP_PREMIUM_URL_LOCAL; // make this path url

  const dropdownHandler = (e) => {
    if (e.target.value === "dashboard") {
      window.location.replace(`${path}/admin`, { replace: true });
    }

    if (e.target.value === "My Subscription") {
      navigate(`/subscription`);
    }
  };

  // 🔹 Admin login handler (separate)
  // const handleAdminLogin = () => {
  //   loginWithRedirect({
  //     appState: { targetUrl: "/admin" }, // redirect admin after login
  //     authorizationParams: {
  //       screen_hint: "login",
  //       login_hint: "admin@gmail.com", // shows admin email in login field
  //     },
  //   });
  // };

  const handleAdminLogin = async () => {
  await loginWithRedirect({
    appState: { targetUrl: "/admin" },
    authorizationParams: {
      screen_hint: "login",
      login_hint: "admin@gmail.com",
      // 👇 this ensures no permission popup:
      prompt: "none",
      audience: "https://dev-zn3pgkpeuwm5a7w3.us.auth0.com/api/v2/",
      scope: "openid profile email",
    },
  });
};


  // 🔹 Restrict admin link visibility to actual admin only
  const isAdmin = user && user.email === "admin@gmail.com";

  return (
    <>
      <nav className="main-nav">
        <div
          className={
            showMediaIcons ? "menu-link mobile-menu-link" : "menu-link"
          }
        >
          <ul>
            <li>
              <a
                href="/"
                style={{
                  textDecoration: "none",
                  color: window.location.pathname === "/" ? "#08da8d" : "",
                }}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="/Weather"
                style={{
                  textDecoration: "none",
                  color:
                    window.location.pathname === "/Weather" ? "#08da8d" : "",
                }}
              >
                Weather
              </a>
            </li>
            <li>
              <a
                href="/Info"
                style={{
                  textDecoration: "none",
                  color: window.location.pathname === "/Info" ? "#08da8d" : "",
                }}
              >
                Agro Info
              </a>
            </li>
            <li>
              <a
                href="/About"
                style={{
                  textDecoration: "none",
                  color: window.location.pathname === "/About" ? "#08da8d" : "",
                }}
              >
                About us
              </a>
            </li>

            <li>
              <a
                style={{ textDecoration: "none", cursor: "pointer" }}
                onClick={() => window.location.replace(path, { replace: true })}
              >
                Premium
              </a>
            </li>

            {isAuthenticated ? (
              <li>
                <select
                  name="My Subscriptions"
                  id="dashboard"
                  className="bg-black text-white border border-gray-600 rounded px-0 py-0 rounded-full cursor-pointer"
                  style={{ fontFamily: "Times New Roman, Times, serif" }}
                  onChange={(e) => dropdownHandler(e)}
                >
                  <option
                    style={{
                      backgroundColor: "black",
                      color: "white",
                      fontFamily: "Times New Roman",
                    }}
                    value=""
                  >
                    Subscriptions
                  </option>
                  <option
                    style={{
                      backgroundColor: "black",
                      color: "white",
                      fontFamily: "Times New Roman",
                    }}
                    value="My Subscription"
                  >
                    My Subscriptions
                  </option>
                  {isAdmin ? (
                    <option
                      style={{
                        backgroundColor: "black",
                        color: "white",
                        fontFamily: "Times New Roman",
                      }}
                      value="dashboard"
                    >
                      Admin Page
                    </option>
                  ) : null}
                </select>
              </li>
            ) : null}
          </ul>
        </div>

        {/* 3rd social media links */}
        <div className="social-media">
          <ul className="user">
            {isAuthenticated && (
              <li>
                <p>{user.name}</p>
              </li>
            )}
            &nbsp;
            {isAuthenticated ? (
              <li>
                <button
                  className="log"
                  style={{ marginRight: 20 }}
                  onClick={() =>
                    logout({
                      logoutParams: {
                        returnTo: window.location.origin, // redirects to home after logout
                      },
                      federated: true, // ensures full Auth0 logout, not just local
                    })
                  }
                >
                  Log Out
                </button>
              </li>
            ) : (
              <li>
                <button
                  className="log"
                  style={{ marginRight: 10 }}
                  onClick={() => loginWithRedirect()}
                >
                  User Login
                </button>
              </li>
            )}
            <li>
              <button
                className="log"
                style={{ marginRight: 20 }}
                onClick={() =>
                  loginWithRedirect({
                    appState: { targetUrl: "/admin" },
                    authorizationParams: {
                      screen_hint: "login",
                      login_hint: "admin@gmail.com", // pre-fills admin email
                      // prevents users from switching accounts in some connections
                      prompt: "login",
                    },
                  })
                }
              >
                Admin Login
              </button>
            </li>
          </ul>

          {/* hamburger menu start */}
          <div className="hamburger-menu">
            <a href="#" onClick={() => setShowMediaIcons(!showMediaIcons)}>
              <GiHamburgerMenu />
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
