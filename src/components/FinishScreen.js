function FinishScreen({ points, totalPoints, highScore, dispatch }) {
  const percentagePoints = (points / totalPoints) * 100;

  let emoji;
  if (percentagePoints > 100) emoji = "🥇";
  if (percentagePoints >= 80 && percentagePoints < 100) emoji = "🎉";
  if (percentagePoints >= 50 && percentagePoints < 80) emoji = "😃";
  if (percentagePoints >= 0 && percentagePoints < 50) emoji = "🤔";
  if (percentagePoints === 0) emoji = "😑";
  return (
    <>
      <p className="result">
        <span>{emoji}</span> You scroed {points} of {totalPoints}(
        {Math.ceil(percentagePoints)}
        %)
      </p>
      <p className="highscore"> Your high score is : {highScore}</p>

      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restart" })}
      >
        Restart the Quiz
      </button>
    </>
  );
}

export default FinishScreen;
