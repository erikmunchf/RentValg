'use client'

import { useState } from 'react'
import { QuestionMarkCircleIcon } from '@heroicons/react/24/outline'
import { quizQuestions } from '@/data/dummyData'

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return
    setSelectedAnswer(answerIndex)
  }

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return
    
    const isCorrect = selectedAnswer === quizQuestions[currentQuestion].correctAnswer
    if (isCorrect) {
      setScore(score + 1)
    }
    
    setShowResult(true)
  }

  const handleNextQuestion = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      alert(`Quiz fullført! Din score: ${score + (selectedAnswer === quizQuestions[currentQuestion].correctAnswer ? 1 : 0)} av ${quizQuestions.length}`)
    }
  }

  const question = quizQuestions[currentQuestion]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <QuestionMarkCircleIcon className="h-8 w-8 text-eco-green mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Miljøquiz</h1>
        </div>
        <p className="text-gray-600">
          Test din kunnskap om miljøgifter og mikroplast
        </p>
      </div>

      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Spørsmål {currentQuestion + 1} av {quizQuestions.length}
          </h2>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-eco-green h-2 rounded-full" 
              style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {question.question}
        </h2>
        
        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => {
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-colors "
            
            if (showResult) {
              if (index === question.correctAnswer) {
                buttonClass += "border-traffic-green bg-green-50 text-green-800"
              } else if (index === selectedAnswer && index !== question.correctAnswer) {
                buttonClass += "border-traffic-red bg-red-50 text-red-800"
              } else {
                buttonClass += "border-gray-200 bg-gray-50 text-gray-600"
              }
            } else {
              if (selectedAnswer === index) {
                buttonClass += "border-eco-green bg-eco-light-green text-eco-green"
              } else {
                buttonClass += "border-gray-200 hover:border-eco-green hover:bg-eco-light-green"
              }
            }
            
            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                className={buttonClass}
                disabled={showResult}
              >
                <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            )
          })}
        </div>
        
        {showResult && (
          <div className="mb-6 p-4 bg-eco-light-green rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Forklaring:</h3>
            <p className="text-gray-700">{question.explanation}</p>
          </div>
        )}
        
        <div className="flex justify-center">
          {!showResult ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedAnswer === null}
              className="bg-eco-green text-white px-8 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send svar
            </button>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="bg-eco-blue text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              {currentQuestion < quizQuestions.length - 1 ? 'Neste spørsmål' : 'Fullfør quiz'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}


