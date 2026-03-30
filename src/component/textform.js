import React, { useState } from "react";

export default function TextForm(props) {
  const [text, setText] = useState("enter text here");

  const handleUpClick = () => {
    console.log("uppercase was clicked", text);
    setText(text.toUpperCase());
    props.showAlert("Converted to uppercase", "success");
  };
  const handleLowClick = () => {
    console.log("lowercase was clicked", text);
    setText(text.toLowerCase());
    props.showAlert("Converted to lowercase", "success");
  };

  const handleOnChange = (event) => {
    console.log("on change");
    setText(event.target.value);
  };

  const handleRemoveExtraSpaces = () => {
    const newText = text.split(/[ ]+/).join(" ").trim();
    setText(newText);
    props.showAlert("Extra spaces removed", "success");
  };

  const handleClearText = () => {
    setText("");
    props.showAlert("Text cleared", "warning");
  };

  return (
    <>
      <div>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea
            className="form-control"
            onChange={handleOnChange}
            value={text}
            id="myBox"
            rows="5"
          />
        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>
          Convert to uppercase
        </button>
        <button className="btn btn-primary mx-1" onClick={handleLowClick}>
          Convert to lowercase
        </button>
        <button className="btn btn-secondary mx-1" onClick={handleRemoveExtraSpaces}>
          Remove extra spaces
        </button>
        <button className="btn btn-danger mx-1" onClick={handleClearText}>
          Clear text
        </button>
      </div>
      <div className="container hello"></div>
      <h1>your text summary</h1>
      <p>{text.split(" ").length} words and {text.length} characters</p>
      <p>(0.008 * {text.split(" ").length}) minutes to read</p>
      <h2>preview</h2>

      <p>{text.length>0 ? text : "Enter some text in the box above to preview it here."}</p>
    </>
  );
}