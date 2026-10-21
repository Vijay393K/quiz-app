
function QuestionCard({
  question,
  secondsLeft,
  selectedAnswer,
  correctIndex,
  feedback,
  players,
  sortedPlayers,
  selfPlayerId,
  onSubmitAnswer,
}) {
  return (
<>
<div className="quiz-topline">
  <div>
  < div className="eyebrow">ROOM {question.roomCode}</div>
    <h1>Quiz time!</h1>
</div>

<div className={`timer ${secondsLeft <= 5 ? "urgent" : ""}`}>
    <span>TIME LEFT</span><strong>{secondsLeft}s</strong>
</div>
</div>

<div className="quiz-progress">
<div style={{ width: `${((question.questionIndex + 1) / question.totalQuestions) * 100}%`,
}}/></div>
<div className="question-meta"><span>
QUESTION {question.questionIndex + 1} OF {question.totalQuestions}
</span><span>UP TO 1,500 POINTS</span></div>
<h2 className="question-title">{question.question}</h2>
<div className="answer-grid">{question.options.map((option, index) => {let className = "answer-option";
if (selectedAnswer === index) className += " selected";
if (correctIndex === index) className += " correct";
if (
correctIndex !== null &&
selectedAnswer === index &&
selectedAnswer !== correctIndex
) {
className += " incorrect";
}
return (
<button key={option} className={className} onClick={() => onSubmitAnswer(index)} disabled={
selectedAnswer !== null ||
correctIndex !== null ||
secondsLeft === 0
}
>
<span className="option-letter">
{String.fromCharCode(65 + index)}
</span>
<span>{option}</span>
</button>
);
})}
</div>

{feedback && (
<div
className={`answer-feedback ${
feedback.correct ? "feedback-correct" : "feedback-wrong"
}`}
>
<strong>{feedback.message}</strong>
<span>
{feedback.correct
? ` You earned ${feedback.points} points.`
: " No points this time."}
</span>
</div>
)}

{correctIndex !== null && (
<div className="answer-feedback feedback-correct">
Correct answer: {question.options[correctIndex]}
<span> · Next question coming up...</span>
</div>
)}

{!feedback && correctIndex === null && (
<p className="quiz-hint">
{selectedAnswer !== null
?"Answer submitted. Waiting for other players..."
:"Choose one answer before the timer runs out."}</p>
)}
</>
);
}

export default QuestionCard;
