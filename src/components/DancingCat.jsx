import catSvg from '../assets/images/cat.svg'
import AnimationControls from './AnimationControls'
import { useAnimation } from '../hooks/useAnimation'
import '../styles/animations.css'

function DancingCat() {
  const {
    isAnimating,
    animationSpeed,
    toggleAnimation,
    setSpeed
  } = useAnimation(true)

  const catStyle = {
    '--animation-speed': `${2 / animationSpeed}s`,
    '--spin-speed': `${4 / animationSpeed}s`,
    '--float-speed': `${3 / animationSpeed}s`
  }

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? 'dancing' : 'static'}`}
        style={catStyle}
      >
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        animationSpeed={animationSpeed}
        onToggle={toggleAnimation}
        onSpeedChange={setSpeed}
      />

      <div className="dance-floor">
        <div className="music-notes">
          <span className="note">🎵</span>
          <span className="note">🎶</span>
          <span className="note">🎵</span>
        </div>
      </div>
    </div>
  )
}

export default DancingCat