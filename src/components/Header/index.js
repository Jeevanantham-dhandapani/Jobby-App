import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import {HiOutlineLogout} from 'react-icons/hi'
import {MdHome} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'

import './index.css'

const Header = props => {
  const {history} = props

  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <div className="header-bg-container">
      <div className="md-container">
        <Link to="/" className="home-header-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>
        <ul className="content-container">
          <div className="home-jobs">
            <li className="header-list">
              <Link to="/" className="link-style content">
                Home
              </Link>
            </li>

            <li className="header-list">
              <Link to="/jobs" className="link-style content">
                Jobs
              </Link>
            </li>
          </div>
          <li className="header-list">
            <button
              type="button"
              className="logout-btn"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>

      <div className="sm-container">
        <Link to="/" className="home-header-link">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo"
          />
        </Link>
        <ul className="content-container">
          <li className="header-list">
            <Link to="/" className="link-style content">
              <MdHome className="nav-icon" />
            </Link>
          </li>

          <li className="header-list">
            <Link to="/jobs" className="link-style content">
              <BsBriefcaseFill className="nav-icon" />
            </Link>
          </li>

          <li className="header-list">
            <button
              type="button"
              className="logout-btn"
              onClick={onClickLogout}
            >
              <HiOutlineLogout className="nav-icon" />
            </button>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default withRouter(Header)
