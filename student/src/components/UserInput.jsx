import React, { useEffect } from 'react'
import { useState } from 'react'

const UserInput = () => {
    const [Name,SetName] = useState("");
    useEffect(() => {
        console.log("changing",Name);
    }, [Name]);

  return (
    <div>
        <h3>UserInput</h3>
      <input
        type="text"
        value={Name}
        onChange={(e) => SetName(e.target.value)}
        placeholder='please enter value'
      />
      <p>Welcome {Name}</p>
    </div>
  )
}

export default UserInput