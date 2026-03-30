import './App.css';
import React, { useState } from 'react';
import Navbar from "./component/Navbar";
import TextForm from "./component/textform";
import Alert from "./component/alert";

function App() {
  const [alert, setAlert] = useState({ msg: '', type: '' });

  const showAlert = (message, type) => {
    setAlert({ msg: message, type: type });
    setTimeout(() => setAlert({ msg: '', type: '' }), 2000);
  };

  const changeBackground = (color) => {
    document.body.style.backgroundColor = color;
  };

  return (
    <>
      <Navbar title="textutils" about="about" changeBackground={changeBackground} />
      {alert.msg && <Alert message={alert.msg} type={alert.type} />}
      <div className="container my-3">
        <TextForm heading="Enter the text to analyze below" showAlert={showAlert} />
      </div>
    </>
  );
}

export default App; 