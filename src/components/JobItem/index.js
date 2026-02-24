import {Component} from 'react'
import Cookies from 'js-cookie'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsBriefcaseFill} from 'react-icons/bs'
import {RiShareBoxFill} from 'react-icons/ri'

import Header from '../Header'

import './index.css'

const apiStatusConst = {
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
  initial: 'INITIAL',
}

class JobItem extends Component {
  state = {jobItemData: [], apiStatus: apiStatusConst.initial}

  componentDidMount() {
    this.getJobItem()
  }

  componentDidUpdate(prevProps) {
    const {match} = this.props
    const {id} = match.params

    if (prevProps.match.params.id !== id) {
      this.getJobItem()
    }
  }

  getJobItem = async () => {
    this.setState({apiStatus: apiStatusConst.inProgress})

    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')

    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()

    if (response.ok) {
      const jobDetails = data.job_details
      const updatedData = {
        id: jobDetails.id,
        companyLogoUrl: jobDetails.company_logo_url,
        companyWebsiteUrl: jobDetails.company_website_url,
        employmentType: jobDetails.employment_type,
        jobDescription: jobDetails.job_description,
        location: jobDetails.location,
        packagePerAnnum: jobDetails.package_per_annum,
        rating: jobDetails.rating,
        title: jobDetails.title,
        lifeAtCompany: {
          description: jobDetails.life_at_company.description,
          imageUrl: jobDetails.life_at_company.image_url,
        },
        skills: jobDetails.skills.map(eachSkill => ({
          name: eachSkill.name,
          imageUrl: eachSkill.image_url,
        })),
        similarJobs: data.similar_jobs.map(eachSimilarJobs => ({
          title: eachSimilarJobs.title,
          companyLogoUrl: eachSimilarJobs.company_logo_url,
          employmentType: eachSimilarJobs.employment_type,
          id: eachSimilarJobs.id,
          jobDescription: eachSimilarJobs.job_description,
          location: eachSimilarJobs.location,
          rating: eachSimilarJobs.rating,
        })),
      }
      this.setState({
        jobItemData: updatedData,
        apiStatus: apiStatusConst.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConst.failure})
    }
  }

  onClickRetry = () => {
    this.getJobItem()
  }

  renderSuccessView = () => {
    const {jobItemData} = this.state
    const {lifeAtCompany = {}, skills = [], similarJobs = []} = jobItemData
    console.log(similarJobs)
    return (
      <>
        <Header />
        <div className="job-item-bg-container">
          <div className="additional-container">
            <div className="job-item-top-card">
              <img
                src={jobItemData.companyLogoUrl}
                alt="job details company logo"
                className="job-details-company-logo"
              />
              <div className="job-details-job-description">
                <h3 className="job-details-job-heading">{jobItemData.title}</h3>
                <div className="job-details-rating-card">
                  <FaStar className="job-details-star-icon" />
                  <p className="job-details-job-rating">{jobItemData.rating}</p>
                </div>
              </div>
            </div>
            <div className="job-details-job-location-package-card">
              <div className="location-type-card">
                <div className="job-details-location-card">
                  <MdLocationOn className="job-details-location-icon" />
                  <p className="job-details-location">{jobItemData.location}</p>
                </div>
                <div className="job-details-location-card">
                  <BsBriefcaseFill className="job-details-location-icon" />
                  <p className="job-details-location">
                    {jobItemData.employmentType}
                  </p>
                </div>
              </div>
              <p className="job-details-package">
                {jobItemData.packagePerAnnum}
              </p>
            </div>

            <hr className="job-details-brake-line" />
            <div className="job-details-description-visit">
              <h1 className="job-details-description-heading">Description</h1>
              <a
                className="company-website-container"
                href={jobItemData.companyWebsiteUrl}
              >
                <p className="job-details-visit">Visit</p>
                <RiShareBoxFill className="share-icon" />
              </a>
            </div>
            <p className="job-item-description">{jobItemData.jobDescription}</p>
            <h1 className="job-details-skill-text">Skills</h1>
            <ul className="job-skill-container">
              {skills.map(eachSkill => (
                <li className="skill-list-card" key={eachSkill.name}>
                  <img
                    src={eachSkill.imageUrl}
                    alt={eachSkill.name}
                    className="skill-img"
                  />
                  <p className="skill-name">{eachSkill.name}</p>
                </li>
              ))}
            </ul>
            <h3 className="life-at-company-text">Life at Company</h3>
            <div className="life-at-company-container">
              <p className="life-at-company-description">
                {lifeAtCompany.description}
              </p>

              <img
                src={lifeAtCompany.imageUrl}
                alt="life at company"
                className="life-at-company-img"
              />
            </div>
          </div>

          <div className="bottom-similar-job-container">
            <h1 className="similar-job-heading">Similar Jobs</h1>
            <ul className="similar-jobs-list">
              {similarJobs.map(each => (
                <li className="similar-jods-list" key={each.id}>
                  <Link to={`/jobs/${each.id}`} className="link-styles">
                    <div className="container">
                      <div className="similar-job-top-card">
                        <img
                          src={each.companyLogoUrl}
                          alt="similar job company logo"
                          className="similar-job-company-logo"
                        />
                        <div className="similar-jobs-title-rating-card">
                          <h1 className="similar-job-title">{each.title}</h1>
                          <div className="similar-job-rating-card">
                            <FaStar className="job-details-star-icon" />
                            <p className="job-details-job-rating">
                              {each.rating}
                            </p>
                          </div>
                        </div>
                      </div>
                      <h1 className="similar-job-description-heading">
                        Description
                      </h1>
                    </div>
                    <p className="similar-job-description">
                      {each.jobDescription}
                    </p>

                    <div className="similar-location location-type-card">
                      <div className="job-details-location-card">
                        <MdLocationOn className="job-details-location-icon" />
                        <p className="job-details-location">{each.location}</p>
                      </div>
                      <div className="job-details-location-card">
                        <BsBriefcaseFill className="job-details-location-icon" />
                        <p className="job-details-location">
                          {each.employmentType}
                        </p>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </>
    )
  }

  renderFailureView = () => (
    <>
      <Header />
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
        <button type="button" className="retry-btn" onClick={this.onClickRetry}>
          Retry
        </button>
      </div>
    </>
  )

  renderLoaderSpinner = () => (
    <div className="loader-view">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#6366f1" height="50" width="50" />
      </div>
    </div>
  )

  renderedView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConst.success:
        return this.renderSuccessView()
      case apiStatusConst.failure:
        return this.renderFailureView()
      case apiStatusConst.inProgress:
        return this.renderLoaderSpinner()
      default:
        return null
    }
  }

  render() {
    return this.renderedView()
  }
}

export default JobItem
