import React, { useState } from "react";
import PropTypes from "prop-types";

const Navbar = (props) => {
  const [mode, setMode] = useState("light");

  const toggleMode = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
    document.body.style.backgroundColor = mode === "light" ? "#1a1a1a" : "#ffffff";
    document.body.style.color = mode === "light" ? "#ffffff" : "#000000";
  };

  const navbarClass = mode === "light" ? "navbar navbar-expand-lg navbar-light bg-light" : "navbar navbar-expand-lg navbar-dark bg-dark";

  return (
    <nav className={navbarClass}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#">{props.title}</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">{props.about}</a>
            </li>
          </ul>
          <form className="d-flex" role="search">
            <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
            <button className="btn btn-outline-success" type="submit">Search</button>
          </form>
          <button className="btn btn-outline-secondary ms-3" onClick={toggleMode} type="button">
            {mode === "light" ? "Enable Dark Mode" : "Enable Light Mode"}
          </button>
          <div className="d-flex ms-3">
            <button className="btn btn-danger me-2" onClick={() => props.changeBackground('red')} type="button">Red</button>
            <button className="btn btn-primary me-2" onClick={() => props.changeBackground('blue')} type="button">Blue</button>
            <button className="btn btn-success me-2" onClick={() => props.changeBackground('green')} type="button">Green</button>
            <button className="btn btn-warning" onClick={() => props.changeBackground('yellow')} type="button">Yellow</button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

Navbar.propTypes = {
  title: PropTypes.string,
  about: PropTypes.string,
  changeBackground: PropTypes.func.isRequired,
};