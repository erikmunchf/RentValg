'use client'

import { useState } from 'react'
import { QuestionMarkCircleIcon, CheckCircleIcon, XCircleIcon, ArrowPathIcon } from '@heroicons/react/24/outline'
import { quizQuestions, funFacts } from '@/data/dummyData'

export default function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizCompleted, setQuizCompleted] = useState(false)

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
      setQuizCompleted(true)
    }
  }

  const handleRestartQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizCompleted(false)
  }

  const getScoreMessage = (score: number, total: number) => {
    const percentage = (score / total) * 100
    if (percentage >= 80) return { message: 'Utmerket!', color: 'text-traffic-green' }
    if (percentage >= 60) return { message: 'Bra jobbet!', color: 'text-traffic-yellow' }
    return { message: 'Prøv igjen!', color: 'text-traffic-red' }
  }

  if (quizCompleted) {
    const scoreMessage = getScoreMessage(score, quizQuestions.length)
    
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="mb-6">
              <CheckCircleIcon className="h-16 w-16 text-eco-green mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Quiz fullført!</h1>
              <p className={`text-xl font-semibold ${scoreMessage.color}`}>
                {scoreMessage.message}
              </p>
            </div>
            
            <div className="bg-eco-light-green rounded-lg p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Din score: {score} av {quizQuestions.length}
              </h2>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div 
                  className="bg-eco-green h-4 rounded-full" 
                  style={{ width: `${(score / quizQuestions.length) * 100}%` }}
                ></div>
              </div>
              <p className="text-gray-600">
                {Math.round((score / quizQuestions.length) * 100)}% riktige svar
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={handleRestartQuiz}
                className="bg-eco-green text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors inline-flex items-center"
              >
                <ArrowPathIcon className="h-5 w-5 mr-2" />
                Ta quiz på nytt
              </button>
              <button
                onClick={() => window.location.href = '/learn'}
                className="bg-eco-blue text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-600 transition-colors"
              >
                Lær mer
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = quizQuestions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center mb-4">
          <QuestionMarkCircleIcon className="h-8 w-8 text-eco-green mr-3" />
          <h1 className="text-3xl font-bold text-gray-900">Miljøquiz</h1>
        </div>
        <p className="text-gray-600">
          Test din kunnskap om miljøgifter og mikroplast
        </p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            Spørsmål {currentQuestion + 1} av {quizQuestions.length}
          </h2>
          <span className="text-sm text-gray-600">
            Score: {score} riktige
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-eco-green h-2 rounded-full" 
            style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Question */}
      <div className="bg-white rounded-lg shadow-md p-8 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {question.question}
        </h2>
        
        <div className="space-y-3">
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
                <div className="flex items-center">
                  <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                  <span>{option}</span>
                  {showResult && index === question.correctAnswer && (
                    <CheckCircleIcon className="h-5 w-5 text-traffic-green ml-auto" />
                  )}
                  {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                    <XCircleIcon className="h-5 w-5 text-traffic-red ml-auto" />
                  )}
                </div>
              </button>
            )
          })}
        </div>
        
        {showResult && (
          <div className="mt-6 p-4 bg-eco-light-green rounded-lg">
            <h3 className="font-semibold text-gray-900 mb-2">Forklaring:</h3>
            <p className="text-gray-700">{question.explanation}</p>
          </div>
        )}
      </div>

      {/* Actions */}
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

      {/* Fun Facts */}
      <div className="mt-12 bg-eco-light-blue rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Dagens fakta</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {funFacts.slice(0, 2).map((fact) => (
            <div key={fact.id} className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">{fact.title}</h4>
              <p className="text-sm text-gray-600">{fact.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


