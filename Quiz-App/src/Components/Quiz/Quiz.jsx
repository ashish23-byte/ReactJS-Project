import React, { useState } from 'react'
import { data } from '../../assets/data'

const Quiz = () => {
  const [index, setIndex] = useState(0)
  const [selectedAns, setSelectedAns] = useState(null)
  const [lock, setLock] = useState(false)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const question = data[index]

  const checkAns = (ans) => {
    if (!lock) {
      setSelectedAns(ans)
      setLock(true)
      if (ans === question.ans) {
        setScore(score + 1)
      }
    }
  }

  const nextQuestion = () => {
    if (!lock) return

    if (index === data.length - 1) {
      setShowResult(true)
    } else {
      setIndex(index + 1)
      setSelectedAns(null)
      setLock(false)
    }
  }

  const resetQuiz = () => {
    setIndex(0)
    setSelectedAns(null)
    setLock(false)
    setScore(0)
    setShowResult(false)
  }

  return (
    <div className="h-screen bg-linear-to-r from-blue-500 to-red-500 flex items-center justify-center">

      <div className="bg-white w-full max-w-3xl p-8 rounded-2xl shadow-lg">

        
        {showResult ? (
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-6">Quiz Completed</h1>
            <p className="text-xl mb-6">
              You scored <span className="font-bold">{score}</span> out of {data.length}
            </p>
            <button
              onClick={resetQuiz}
              className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Reset Quiz
            </button>
          </div>
        ) : (
          <>
            
            <h1 className="font-bold text-3xl mb-6">Quiz App</h1>
            <hr />

            <h2 className="mt-6 text-2xl font-semibold">
              {index + 1}. {question.question}
            </h2>

           
            <ul className="mt-6 space-y-3">
              {[1, 2, 3, 4].map((ans) => (
                <li
                  key={ans}
                  onClick={() => checkAns(ans)}
                  className={`p-3 border rounded cursor-pointer transition
                    ${
                      lock
                        ? question.ans === ans
                          ? "bg-green-500 text-white"
                          : selectedAns === ans
                          ? "bg-red-500 text-white"
                          : "opacity-50"
                        : "hover:bg-gray-200"
                    }
                  `}
                >
                  {question[`option${ans}`]}
                </li>
              ))}
            </ul>

           
            <div className="mt-6 flex justify-center">
              <button
                onClick={nextQuestion}
                className={`px-6 py-2 rounded text-white
                  ${lock ? "bg-blue-500 hover:bg-blue-600" : "bg-gray-400 cursor-not-allowed"}
                `}
              >
                Next
              </button>
            </div>

           
            <div className="mt-4 text-center text-sm text-gray-600">
              {index + 1} of {data.length} Questions
            </div>
          </>
        )}

      </div>
    </div>
  )
}

export default Quiz
