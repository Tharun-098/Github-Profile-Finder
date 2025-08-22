import React from 'react'

const Information = ({image,following,link,date,repo,followers}) => {
    const dates=new Date(date)
  return (
    <div className='information'>
      <img src={image} />
      <div className="pub">
      <a href={link}>{link}</a>
      <h2>Users joined on {`${dates.getDate()} ${dates.toLocaleDateString('en-us',
        {month:"short"})} ${dates.getFullYear()}`}</h2>
       </div>
      <h2>Public Repository {repo}</h2>
      <h2>Followers {followers}</h2>
      <h2>Following {following}</h2>
    </div>
  )
}

export default Information
