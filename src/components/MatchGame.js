import {Component} from 'react'
import TabItem from './TabItem'
import ThumbnailItem from './ThumbnailItem'
import ScoreCard from './ScoreCard'
import './MatchGame.css'

class MatchGame extends Component {
  state = (() => {
    const {imagesList} = this.props // destructure here
    return {
      score: 0,
      time: 60,
      activeTab: 'FRUIT',
      matchedImageUrl: imagesList[0].imageUrl,
      isGameOver: false,
    }
  })()

  componentDidMount() {
    this.startTimer()
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  startTimer = () => {
    this.timerId = setInterval(() => {
      this.setState(prev => {
        if (prev.time === 1) {
          clearInterval(this.timerId)
          return {time: 0, isGameOver: true}
        }
        return {time: prev.time - 1}
      })
    }, 1000)
  }

  changeTab = tabId => {
    this.setState({activeTab: tabId})
  }

  onClickThumbnail = clickedUrl => {
    const {matchedImageUrl} = this.state
    const {imagesList} = this.props

    if (clickedUrl === matchedImageUrl) {
      const randomImage =
        imagesList[Math.floor(Math.random() * imagesList.length)]
      this.setState(prev => ({
        score: prev.score + 1,
        matchedImageUrl: randomImage.imageUrl,
      }))
    } else {
      clearInterval(this.timerId)
      this.setState({isGameOver: true})
    }
  }

  resetGame = () => {
    const {imagesList} = this.props
    clearInterval(this.timerId)
    this.setState(
      {
        score: 0,
        time: 60,
        activeTab: 'FRUIT',
        matchedImageUrl: imagesList[0].imageUrl,
        isGameOver: false,
      },
      this.startTimer,
    )
  }

  render() {
    const {score, time, activeTab, matchedImageUrl, isGameOver} = this.state
    const {tabsList, imagesList} = this.props

    if (isGameOver)
      return <ScoreCard score={score} onPlayAgain={this.resetGame} />

    const filteredThumbnails = imagesList.filter(
      img => img.category === activeTab,
    )

    return (
      <div className="match-game-container">
        <header className="header">
          <ul className="nav-list">
            <li>
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-website-logo.png"
                alt="website logo"
              />
            </li>
          </ul>
          <div className="score-timer">
            <p>
              Score: <span>{score}</span>
            </p>
            <p>
              <img
                src="https://assets.ccbp.in/frontend/react-js/match-game-timer-img.png"
                alt="timer"
              />
              {time} sec
            </p>
          </div>
        </header>

        <img src={matchedImageUrl} alt="match" className="match-image" />

        <ul className="tabs-container">
          {tabsList.map(tab => (
            <TabItem
              key={tab.tabId}
              tabDetails={tab}
              isActive={activeTab === tab.tabId}
              onClickTab={this.changeTab}
            />
          ))}
        </ul>

        <ul className="thumbnails-container">
          {filteredThumbnails.map(img => (
            <ThumbnailItem
              key={img.id}
              imageDetails={img}
              onClickThumbnail={this.onClickThumbnail}
            />
          ))}
        </ul>
      </div>
    )
  }
}

export default MatchGame
