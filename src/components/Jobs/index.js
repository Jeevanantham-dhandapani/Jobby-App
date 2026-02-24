import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsSearch, BsBriefcaseFill} from 'react-icons/bs'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import Loader from 'react-loader-spinner'

import Header from '../Header'
import Profile from '../Profile'

import './index.css'

// These are the lists used in the application. You can move them to any component needed.
const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const apiStatusConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FALIURE',
  inProcess: 'IN_PROCESS',
}

class Jobs extends Component {
  state = {
    jobsData: [],
    apiStatus: apiStatusConst.initial,
    selectEmploymentTypes: [],
    selectSalaryRange: '',
    selectSearch: '',
  }

  componentDidMount() {
    this.getJobsDetails()
  }

  getJobsDetails = async () => {
    this.setState({apiStatus: apiStatusConst.inProcess})

    const {selectEmploymentTypes, selectSalaryRange, selectSearch} = this.state
    const employmentsType = selectEmploymentTypes.join(',')
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${employmentsType}&minimum_package=${selectSalaryRange}&search=${selectSearch}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      const updatedData = data.jobs.map(eachJob => ({
        id: eachJob.id,
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        location: eachJob.location,
        packagePerAnnum: eachJob.package_per_annum,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({jobsData: updatedData, apiStatus: apiStatusConst.success})
    } else {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  onChangeEmployementType = event => {
    const {selectEmploymentTypes} = this.state

    const {id, checked} = event.target

    const updatedList = checked
      ? [...selectEmploymentTypes, id]
      : selectEmploymentTypes.filter(each => each !== id)

    this.setState({selectEmploymentTypes: updatedList}, this.getJobsDetails)
  }

  onChangeSalaryRange = event => {
    this.setState({selectSalaryRange: event.target.id}, this.getJobsDetails)
  }

  onChangeSearchInput = event => {
    this.setState({selectSearch: event.target.value})
  }

  onClickSearch = () => {
    this.getJobsDetails()
  }

  onClickRetry = () => {
    this.getJobsDetails()
  }

  renderSuccessView = () => {
    const {jobsData, selectSearch} = this.state
    return (
      <>
        <Header />
        <div className="jobs-bg-container">
          <div className="profile-and-requirement-container">
            <Profile />
            <hr className="brake-line" />
            <div className="type-of-employment">
              <h1 className="type-of-employment-heading">Type of Employment</h1>
              <ul className="type-of-employment-list-container">
                {employmentTypesList.map(each => (
                  <li className="input-type" key={each.employmentTypeId}>
                    <input
                      type="checkbox"
                      id={each.employmentTypeId}
                      onChange={this.onChangeEmployementType}
                    />
                    <label
                      htmlFor={each.employmentTypeId}
                      className="label-text"
                    >
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="brake-line" />

            <div className="salery-range">
              <h1 className="type-of-employment-heading">Salary Range</h1>
              <ul className="type-of-employment-list-container">
                {salaryRangesList.map(each => (
                  <li className="input-type" key={each.salaryRangeId}>
                    <input
                      type="radio"
                      name="salary"
                      id={each.salaryRangeId}
                      onChange={this.onChangeSalaryRange}
                    />
                    <label htmlFor={each.salaryRangeId} className="label-text">
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="jobs-container">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="job-search-element"
                onChange={this.onChangeSearchInput}
                value={selectSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-btn"
                onClick={this.onClickSearch}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            {jobsData.length === 0 ? (
              this.renderNoJobsView()
            ) : (
              <ul className="job-description">
                {jobsData.map(each => (
                  <Link
                    to={`/jobs/${each.id}`}
                    key={each.id}
                    className="link-styles"
                  >
                    <li className="job-list">
                      <div className="img-heading-card">
                        <img
                          src={each.companyLogoUrl}
                          alt="company logo"
                          className="company-logo"
                        />
                        <div className="title-rating-card">
                          <h1 className="card-tile">{each.title}</h1>
                          <div className="rating-card">
                            <FaStar className="star-logo" />
                            <p className="rating">{each.rating}</p>
                          </div>
                        </div>
                      </div>
                      <div className="additional-info-container">
                        <div className="location-job-type-card">
                          <div className="location-card">
                            <MdLocationOn className="location-icon" />
                            <p className="location">{each.location}</p>
                          </div>
                          <div className="location-card">
                            <BsBriefcaseFill className="location-icon" />
                            <p className="location">{each.employmentType}</p>
                          </div>
                        </div>
                        <p className="package">{each.packagePerAnnum}</p>
                      </div>
                      <hr className="brake-line" />
                      <h3 className="description-heading">Description</h3>
                      <p className="description">{each.jobDescription}</p>
                    </li>
                  </Link>
                ))}
              </ul>
            )}
          </div>
        </div>
      </>
    )
  }

  renderNoJobsView = () => (
    <div className="no-jobs-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  renderFailureView = () => {
    const {selectSearch} = this.state
    return (
      <>
        <Header />
        <div className="jobs-bg-container">
          <div className="profile-and-requirement-container">
            <Profile />
            <hr className="brake-line" />
            <div className="type-of-employment">
              <h1 className="type-of-employment-heading">Type of Employment</h1>
              <ul className="type-of-employment-list-container">
                {employmentTypesList.map(each => (
                  <li className="input-type" key={each.employmentTypeId}>
                    <input
                      type="checkbox"
                      id={each.employmentTypeId}
                      onChange={this.onChangeEmployementType}
                    />
                    <label
                      htmlFor={each.employmentTypeId}
                      className="label-text"
                    >
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="brake-line" />

            <div className="salery-range">
              <h1 className="type-of-employment-heading">Salary Range</h1>
              <ul className="type-of-employment-list-container">
                {salaryRangesList.map(each => (
                  <li className="input-type" key={each.salaryRangeId}>
                    <input
                      type="radio"
                      name="salary"
                      id={each.salaryRangeId}
                      onChange={this.onChangeSalaryRange}
                    />
                    <label htmlFor={each.salaryRangeId} className="label-text">
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="jobs-container">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="job-search-element"
                onChange={this.onChangeSearchInput}
                value={selectSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-btn"
                onClick={this.onClickSearch}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <div className="failure-view">
              <img
                src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
                alt="failure view"
                className="failure-img"
              />
              <h1 className="failure-text">Oops! Something Went Wrong</h1>
              <p className="failure-reason">
                We cannot seem to find the page you are looking for.
              </p>
              <button
                type="button"
                className="retry-btn"
                onClick={this.onClickRetry}
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      </>
    )
  }

  renderLoaderSpinner = () => {
    const {jobsData, selectSearch} = this.state
    console.log(jobsData)
    return (
      <>
        <Header />
        <div className="jobs-bg-container">
          <div className="profile-and-requirement-container">
            <Profile />
            <hr className="brake-line" />
            <div className="type-of-employment">
              <h1 className="type-of-employment-heading">Type of Employment</h1>
              <ul className="type-of-employment-list-container">
                {employmentTypesList.map(each => (
                  <li className="input-type" key={each.employmentTypeId}>
                    <input
                      type="checkbox"
                      id={each.employmentTypeId}
                      onChange={this.onChangeEmployementType}
                    />
                    <label
                      htmlFor={each.employmentTypeId}
                      className="label-text"
                    >
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>

            <hr className="brake-line" />

            <div className="salery-range">
              <h1 className="type-of-employment-heading">Salary Range</h1>
              <ul className="type-of-employment-list-container">
                {salaryRangesList.map(each => (
                  <li className="input-type" key={each.salaryRangeId}>
                    <input
                      type="radio"
                      name="salary"
                      id={each.salaryRangeId}
                      onChange={this.onChangeSalaryRange}
                    />
                    <label htmlFor={each.salaryRangeId} className="label-text">
                      {each.label}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="jobs-container">
            <div className="search-container">
              <input
                type="search"
                placeholder="Search"
                className="job-search-element"
                onChange={this.onChangeSearchInput}
                value={selectSearch}
              />
              <button
                type="button"
                data-testid="searchButton"
                className="search-btn"
                onClick={this.onClickSearch}
              >
                <BsSearch className="search-icon" />
              </button>
            </div>
            <div className="loader-view">
              <div className="loader-container" data-testid="loader">
                <Loader
                  type="ThreeDots"
                  color="#6366f1"
                  height="50"
                  width="50"
                />
              </div>
            </div>
          </div>
        </div>
      </>
    )
  }

  renderMethod = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConst.inProcess:
        return this.renderLoaderSpinner()

      case apiStatusConst.success:
        return this.renderSuccessView()

      case apiStatusConst.failure:
        return this.renderFailureView()

      default:
        return null
    }
  }

  render() {
    return this.renderMethod()
  }
}

export default Jobs
