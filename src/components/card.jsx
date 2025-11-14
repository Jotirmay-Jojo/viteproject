import React from 'react'

const card = (props) => {
  return (
    <div className="Card">
      <img src={props.img} alt="" />
      <h1>{props.user}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, nulla!</p>
      <button>View profile</button>
    </div>
  )
}

export default card
