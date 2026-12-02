import { useEffect, useState } from "react";
import Timer from "../timer/Timer";
import css from "./EscapeRoom.module.css";
import LetterInput from "../letterInput/LetterInput";

export default function EscapeRoom() {
  const password = "ESCAPE";
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState("");
  const answer = password.split("").map((_, index) => answers[index] || "").join("");
  const handleInputChange = (id, value) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleCheckAnswer = () => {
    console.log(answers)
    if (answer.toLowerCase() === password.toLowerCase()) {
      setResult("right");
    } else {
      setResult("wrong");
    }
  };
useEffect(() => {console.log(answer)}, [answer])
  return (
    <div className={`${css.room} ${result && css[result]}`}>
      <Timer stopped={result === "right"} />
      {password.split("").map((_, index) => (
        <LetterInput key={index} id={index} onChange={handleInputChange} />
      ))}
      <button onClick={handleCheckAnswer}>enter</button>
    </div>
  );
}
