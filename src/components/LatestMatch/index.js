// Write your code here

import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props

  const {
    competingTeam,
    competingTeamLogo,
    date,
    venue,
    result,
    firstInnings,
    secondInnings,
    manOfTheMatch,
    umpires,
  } = latestMatchDetails

  return (
    <div className="latest-match-card">
      <div className="latest-match-main-details">
        <div>
          <p className="competing-team-name">{competingTeam}</p>
          <p className="date">{date}</p>
          <p className="venue">{venue}</p>
          <p className="result">{result}</p>
        </div>

        <img
          className="latest-match-team-logo"
          src={competingTeamLogo}
          alt={`latest match ${competingTeam}`}
        />
      </div>

      <hr className="separator" />

      <div className="latest-match-additional-details">
        <p className="detail-heading">First Innings</p>
        <p className="detail-value">{firstInnings}</p>

        <p className="detail-heading">Second Innings</p>
        <p className="detail-value">{secondInnings}</p>

        <p className="detail-heading">Man Of The Match</p>
        <p className="detail-value">{manOfTheMatch}</p>

        <p className="detail-heading">Umpires</p>
        <p className="detail-value">{umpires}</p>
      </div>
    </div>
  )
}

export default LatestMatch
