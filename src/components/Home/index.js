// Write your code here

import {Component} from 'react'
import Loader from 'react-loader-spinner'

import TeamCard from '../TeamCard'

import './index.css'

const teamsApiUrl = 'https://apis.ccbp.in/ipl'

class Home extends Component {
  state = {
    teamsList: [],
    isLoading: true,
  }

  componentDidMount() {
    this.getTeams()
  }

  getTeams = async () => {
    const options = {
      method: 'GET',
    }

    const response = await fetch(teamsApiUrl, options)

    if (response.ok === true) {
      const data = await response.json()

      const updatedTeamsList = data.teams.map(eachTeam => ({
        id: eachTeam.id,
        name: eachTeam.name,
        teamImageUrl: eachTeam.team_image,
      }))

      this.setState({
        teamsList: updatedTeamsList,
        isLoading: false,
      })
    }
  }

  renderLoader = () => (
    <div className="loader-container" data-testid="loader">
      <Loader type="Oval" color="#ffffff" height={50} width={50} />
    </div>
  )

  renderTeamsList = () => {
    const {teamsList} = this.state

    return (
      <ul className="teams-list">
        {teamsList.map(eachTeam => (
          <TeamCard key={eachTeam.id} teamDetails={eachTeam} />
        ))}
      </ul>
    )
  }

  render() {
    const {isLoading} = this.state

    if (isLoading) {
      return (
        <div className="home-bg-container">
          <div className="home-container">{this.renderLoader()}</div>
        </div>
      )
    }

    return (
      <div className="home-bg-container">
        <div className="home-container">
          <div className="ipl-heading-container">
            <img
              src="https://assets.ccbp.in/frontend/react-js/ipl-logo-img.png"
              alt="ipl logo"
              className="ipl-logo"
            />
            <h1 className="ipl-heading">IPL Dashboard</h1>
          </div>

          {this.renderTeamsList()}
        </div>
      </div>
    )
  }
}

export default Home
