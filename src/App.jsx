import { useState } from "react";
import "./App.css";
import { kbcQuestion } from "./question";

function App() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const currentData = kbcQuestion[currentQuestionIndex];

  const handleOptionClick = (selectedIndex) => {
    if (selectedIndex === currentData.correctAnswer) {
      alert("Sahi Jawab!");

      if (currentQuestionIndex < kbcQuestion.length - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        alert("7 CRORE!! ADBHUT!! ADBHUT!!");
      }
    } else {
      alert("Galat Jawab. Bhaag yaha se!!");
      setCurrentQuestionIndex(0);
    }
  };

  return (
    <div className="conatainer mt-5 text-center">
      <h1 className="display-4 text-warning fw-bold mb-5">
        Kaun Banega Crorepati
      </h1>

      <div className="mx-auto" style={{ maxWidth: "800px" }}>
        {/* The Question Box */}
        <div className="card bg-dark border-warning text-white p-4 mb-4">
          <h3 className="mb-0">{currentData.text}</h3>
        </div>

        {/* The Options Grid */}
        <div className="row g-3">
          {currentData.options.map((option, index) => (
            <div className="col-12 col-md-6" key={index}>
              <button
                className="btn btn-outline-warning w-100 fs-5 p-3 rounded-pill text-start ps-5"
                onClick={() => handleOptionClick(index)}
              >
                {/* Trick to turn index into abcd */}
                <span className="fw-bold me-3 text-white">
                  {String.fromCharCode(65 + index)}:
                </span>
                <span className="text-white">{option}</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
