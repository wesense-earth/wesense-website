import React, { useEffect } from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

const Header = ({ theme, toggleTheme }) => {
  // The menu is shared with the other WeSense sites: public/menu.js. Loaded after the page
  // is mounted, so it fills elements React has already made.
  useEffect(() => {
    document.head.append(Object.assign(document.createElement('script'), { src: '/menu.js' }));
  }, []);

  return (
    <Navbar expand="lg" sticky="top" className="shadow-sm">
      <Container fluid className="px-4">
        <Navbar.Brand href="/" title="WeSense.earth home">
          <img
            src="/logos/logo-mark.png"
            alt=""
            width="32"
            height="32"
            className="d-inline-block align-middle"
          />
          <span className="navbar-brand-name align-middle">WeSense</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="align-items-lg-center nav-app-links">
            <wesense-menu show="app"></wesense-menu>
          </Nav>
          <span className="nav-site-separator d-none d-lg-inline" aria-hidden="true">|</span>
          <Nav className="align-items-lg-center nav-site-links">
            <wesense-menu show="site"></wesense-menu>
          </Nav>
          <Nav className="ms-auto align-items-lg-center">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={toggleTheme}
              className="align-self-start align-self-lg-center"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
