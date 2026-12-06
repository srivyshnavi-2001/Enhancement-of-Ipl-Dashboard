// Write your code here

import './index.css'

const MatchCard = props => {
  const {matchDetails} = props

  const {competingTeam, competingTeamLogo, result, matchStatus} = matchDetails

  const statusClassName =
    matchStatus === 'Won' ? 'match-status won' : 'match-status lost'

  return (
    <li className="match-card">
      <img
        className="recent-match-logo"
        src={competingTeamLogo}
        alt={`competing team ${competingTeam}`}
      />

      <p className="recent-match-team-name">{competingTeam}</p>

      <p className="recent-match-result">{result}</p>

      <p className={statusClassName}>{matchStatus}</p>
    </li>
  )
}

export default MatchCard
