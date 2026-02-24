import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import './index.css'

const apiStatusConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FALIURE',
  inProcess: 'IN_PROCESS',
}

class Profile extends Component {
  state = {profileDetails: {}, apiStatus: apiStatusConst.initial}

  jwtToken = Cookies.get('jwt_token')

  componentDidMount() {
    this.getProfile()
  }

  getProfile = async () => {
    this.setState({apiStatus: apiStatusConst.inProcess})
    const jwtToken = Cookies.get('jwt_token')
    const profileApi = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const profileResponse = await fetch(profileApi, options)
    const data = await profileResponse.json()
    if (profileResponse.ok) {
      const profileData = data.profile_details
      const updatedProfile = {
        name: profileData.name,
        profileImgUrl: profileData.profile_image_url,
        shortBio: profileData.short_bio,
      }
      this.setState({
        profileDetails: updatedProfile,
        apiStatus: apiStatusConst.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  onClickRetry = () => {
    this.getProfile()
  }

  renderSuccussView = () => {
    const {profileDetails} = this.state
    const {name, profileImgUrl, shortBio} = profileDetails

    return (
      <div className="profile-container">
        <img src={profileImgUrl} alt="profile" className="profile-img" />
        <h1 className="profile-heading">{name}</h1>
        <p className="profile-bio">{shortBio}</p>
      </div>
    )
  }

  renderLoaderSpinner = () => (
    <div className="profile-container">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#6366f1" height="50" width="50" />
      </div>
    </div>
  )

  renderFailureView = () => (
    <div className="profile-failure-container">
      <button type="button" className="retry-btn" onClick={this.onClickRetry}>
        Retry
      </button>
    </div>
  )

  render() {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConst.success:
        return this.renderSuccussView()
      case apiStatusConst.inProcess:
        return this.renderLoaderSpinner()
      case apiStatusConst.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }
}

export default Profile
