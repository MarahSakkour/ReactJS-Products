import React from 'react'

export default function Person(props) {
  return (
    <div>
        <h2>name: {props.name}</h2>
        <h2>age: {props.age}</h2>
        <h2>city: {props.city}</h2>
    </div>
  )
}

