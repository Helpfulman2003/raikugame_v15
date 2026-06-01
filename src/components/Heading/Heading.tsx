import React from 'react'
import "./Heading.css"

interface Iprops {
    type: String
    text: String
}

const Heading: React.FC<Iprops> = (props) => {
    const { type, text } = props
    return (
        <p className={`heading-${type}`}>{text}</p>
    )
}

export default Heading