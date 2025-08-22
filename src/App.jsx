import React, { useEffect, useState } from 'react'
import Input from './Components/Input'
import '../src/App.css'
import Information from './Components/Information'
const App = () => {
  const [name,setName]=useState('joshwa00')
  const [image,setImg]=useState()
  const [link,setLink]=useState('')
  const [date,setDate]=useState('')
  const [repo,setRepo]=useState('')
  const [followers,setFollowers]=useState('')
  const [following,setFollowing]=useState('')
  async function fetchName(){
    try{
      const data=await fetch(`https://api.github.com/users/${name}`)
      const res=await data.json()
      console.log(res)
      setImg(res.avatar_url)
      setLink(res.html_url)
      setDate(res.created_at)
      setRepo(res.public_repos)
      setFollowers(res.followers)
      setFollowing(res.following)
      console.log(Image)
    }
    catch(error){
      console.log(error)
    }
  }
  useEffect(()=>{
    fetchName()
  },[])
   function handleClick() {
     fetchName() 
  }
  return (
    <>
      <Input name={name} setName={setName} handleClick={handleClick}/>
      <Information repo={repo} following={following} followers={followers} date={date} image={image} link={link}/>
    </>
  )
}

export default App
