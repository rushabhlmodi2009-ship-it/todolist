
import React, { useState } from 'react'
import './Progress.css'
const Progress = () => {
    const [progress, setProgress] = useState(0)

    return (
        <div>
            <h1>Progress Bar</h1>

            <h3>{progress}%</h3>

            <div className="progress-container">
                <div
                    className="progress-bar"
                    style={{ width: `${progress}%` }}
                ></div>
            </div>

            <button onClick={() => setProgress(progress + 10)}>
                Increase
            </button>

            <button onClick={() => setProgress(0)}>
                Reset
            </button>
        </div>
    )
}

export default Progress
