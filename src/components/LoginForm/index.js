import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

class LoginForm extends Component {
  state = {username: '', password: '', errorMsg: '', isShowErrMsg: false}

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onSuccessLogin = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onLoginFailure = errMsg => {
    this.setState({errorMsg: errMsg, isShowErrMsg: true})
  }

  onSubmitForm = async event => {
    event.preventDefault()

    const {username, password} = this.state
    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()

    if (response.ok) {
      this.onSuccessLogin(data.jwt_token)
    } else {
      this.onLoginFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, isShowErrMsg, errorMsg} = this.state

    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="login-bg-container">
        <form className="form-container" onSubmit={this.onSubmitForm}>
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="website-logo-img"
          />
          <div className="input-container">
            <label htmlFor="userName" className="input-label">
              USERNAME
            </label>
            <input
              type="text"
              placeholder="USERNAME"
              id="userName"
              className="input-element"
              onChange={this.onChangeUsername}
              value={username}
            />
          </div>

          <div className="input-container">
            <label htmlFor="passWord" className="input-label">
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="PASSWORD"
              id="passWord"
              className="input-element"
              onChange={this.onChangePassword}
              value={password}
            />
          </div>
          <button type="submit" className="submit-btn">
            Login
          </button>
          {isShowErrMsg && <p className="err-msg">{`*${errorMsg}`}</p>}
        </form>
      </div>
    )
  }
}

export default LoginForm
