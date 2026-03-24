import { useState } from "react";

function TodoForm({ onAdd }) {
  const [inPutValue, setInputValue] = useState("");

  const handleSubmit = () => {
    onAdd(inPutValue);
    setInputValue("");
  };

  return (
    <div>
      <input
        type="text"
        value={inPutValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleSubmit}>추가</button>
    </div>
  );
}

export default TodoForm;
