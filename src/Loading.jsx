import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Loading = ({ percentage }) => {
    let arr = [10, 20, 30, 50, 70, 100]
    const [value, setvalue] = useState(0)


    useEffect(() => {
        let timer;
        for (let i = 0; i < arr.length; i++) {

            timer = setTimeout(() => {
                setvalue(arr[i])

            }, i * 1000)

        }
        return () => {
            clearTimeout(timer)
        }

    }

        , [])

    return (
        <div>
            <h1>Loading...</h1>
            <div className='parent-bar'>

                <div
                    className='loading-bar'
                    style={
                        {
                            width: `${100}%`,
                            transform: `translateX(${value - 100}%)`,

                        }
                    }>{value}%</div>
            </div>
        </div>
    )
}

export default Loading