const ScoreCard = ({score, onPlayAgain}) => (
  <div className="score-card-container">
    <li>
      <img
        src="https://assets.ccbp.in/frontend/react-js/match-game-trophy.png"
        alt="trophy"
        className="trophy-image"
      />
      <p>YOUR SCORE</p>
      <h1>{score}</h1>
    </li>
    <li>
      <button type="button" onClick={onPlayAgain}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/match-game-play-again-img.png"
          alt="reset"
        />
        PLAY AGAIN
      </button>
    </li>
  </div>
)

export default ScoreCard
