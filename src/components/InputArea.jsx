import { useState } from "react";

export default function InputArea(props) {
  let [input, setInput] = useState("");

  function handleChange(event) {
    let { value } = event.target;
    setInput(value);
  }

  return (
    <div>
      <input type="text" name="item" value={input} onChange={handleChange} />
      <button
        onClick={() => {
          props.onClick(input);
          setInput(" "); 
        }}
      >
        ADD
      </button>
    </div>
  );
}
