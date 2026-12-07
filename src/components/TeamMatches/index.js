// Write your code here

import {Component} from 'react'
import Loader from 'react-loader-spinner'
import {PieChart, Pie, Cell, Legend} from 'recharts'

import LatestMatch from '../LatestMatch'
import MatchCard from '../MatchCard'

import './index.css'

const colors = ['#d72635', '#ffffff', '#1e293b']

class TeamMatches extends Component {
  state = {
    teamMatchesData: {},
    isLoading: true,
  }

  componentDidMount() {
    this.getTeamMatches()
  }

  getTeamMatches = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params

    const apiUrl = `https://apis.ccbp.in/ipl/${id}`
    const response = await fetch(apiUrl)
    const data = await response.json()

    const latestMatchDetails = {
      umpires: data.latest_match_details.umpires,
      result: data.latest_match_details.result,
      manOfTheMatch: data.latest_match_details.man_of_the_match,
      id: data.latest_match_details.id,
      date: data.latest_match_details.date,
      venue: data.latest_match_details.venue,
      competingTeam: data.latest_match_details.competing_team,
      competingTeamLogo: data.latest_match_details.competing_team_logo,
      firstInnings: data.latest_match_details.first_innings,
      secondInnings: data.latest_match_details.second_innings,
    }

    const recentMatches = data.recent_matches.map(eachMatch => ({
      umpires: eachMatch.umpires,
      result: eachMatch.result,
      manOfTheMatch: eachMatch.man_of_the_match,
      id: eachMatch.id,
      date: eachMatch.date,
      venue: eachMatch.venue,
      competingTeam: eachMatch.competing_team,
      competingTeamLogo: eachMatch.competing_team_logo,
      matchStatus: eachMatch.match_status,
    }))

    const wonMatches = recentMatches.filter(
      eachMatch => eachMatch.matchStatus === 'Won',
    ).length

    const lostMatches = recentMatches.filter(
      eachMatch => eachMatch.matchStatus === 'Lost',
    ).length

    const drawnMatches = recentMatches.filter(
      eachMatch => eachMatch.matchStatus === 'Drawn',
    ).length

    const matchStatistics = [
      {
        name: 'Won',
        value: wonMatches,
      },
      {
        name: 'Lost',
        value: lostMatches,
      },
      {
        name: 'Drawn',
        value: drawnMatches,
      },
    ]

    const updatedData = {
      teamBannerUrl: data.team_banner_url,
      latestMatchDetails,
      recentMatches,
      matchStatistics,
    }

    this.setState({
      teamMatchesData: updatedData,
      isLoading: false,
    })
  }

  onClickBack = () => {
    const {history} = this.props
    history.push('/')
  }

  renderMatchStatistics = () => {
    const {teamMatchesData} = this.state
    const {matchStatistics} = teamMatchesData

    return (
      <div className="match-statistics-container">
        <h1 className="match-statistics-heading">Match Statistics</h1>

        <PieChart width={400} height={300}>
          <Pie
            data={matchStatistics}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            isAnimationActive={false}
          >
            {matchStatistics.map((entry, index) => (
              <Cell key={entry.name} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Legend />
        </PieChart>
      </div>
    )
  }

  renderTeamMatches = () => {
    const {teamMatchesData} = this.state
    const {teamBannerUrl, latestMatchDetails, recentMatches} = teamMatchesData

    return (
      <div className="team-matches-content">
        <img className="team-banner" src={teamBannerUrl} alt="team banner" />

        <p className="latest-matches-heading">Latest Matches</p>

        <LatestMatch latestMatchDetails={latestMatchDetails} />

        <ul className="recent-matches-list">
          {recentMatches.map(eachMatch => (
            <MatchCard matchDetails={eachMatch} key={eachMatch.id} />
          ))}
        </ul>

        {this.renderMatchStatistics()}

        <button
          type="button"
          className="back-button"
          onClick={this.onClickBack}
        >
          Back
        </button>
      </div>
    )
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  render() {
    const {isLoading} = this.state

    return (
      <div className="team-matches-bg-container">
        {isLoading ? this.renderLoader() : this.renderTeamMatches()}
      </div>
    )
  }
}

export default TeamMatches
