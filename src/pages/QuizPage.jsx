import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Award,
  BrainCircuit,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { QUIZ_QUESTIONS } from '../data/quizData'

function getPerformanceFeedback(score, total) {
  const ratio = score / total
  if (ratio >= 0.9) {
    return {
      title: 'CyberSmart Champion',
      badge: 'Excellent Awareness',
      message:
        'Outstanding work! You have a sharp eye for digital fraud tactics, payment safety, and official reporting practices.',
      tone: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200',
    }
  }
  if (ratio >= 0.7) {
    return {
      title: 'Strong Cyber Guardian',
      badge: 'Good Awareness',
      message:
        'Well done! You recognize most common scams. Review the few questions you missed to sharpen your instincts even further.',
      tone: 'border-cyan-400/40 bg-cyan-500/10 text-cyan-200',
    }
  }
  if (ratio >= 0.5) {
    return {
      title: 'Building Cyber Awareness',
      badge: 'Keep Practicing',
      message:
        'You know several core safety habits, though a few scam traps caught you off guard. Exploring the Interactive Scenarios and Safety Tips will boost your confidence.',
      tone: 'border-amber-400/40 bg-amber-500/10 text-amber-200',
    }
  }
  return {
    title: 'Time to Strengthen Your Shield',
    badge: 'Review Recommended',
    message:
      'Digital scams can be deceptive—and practicing here is the safest way to learn! Take a quick tour through Types of Digital Frauds and the 5 Golden Rules, then try again.',
    tone: 'border-rose-400/40 bg-rose-500/10 text-rose-200',
  }
}

export function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [score, setScore] = useState(0)
  const [answersLog, setAnswersLog] = useState([])
  const [isFinished, setIsFinished] = useState(false)

  const totalQuestions = QUIZ_QUESTIONS.length
  const currentQuestion = QUIZ_QUESTIONS[currentIndex]
  const hasAnswered = selectedIndex !== null

  const handleOptionSelect = (optionIdx) => {
    if (hasAnswered) return
    setSelectedIndex(optionIdx)
    const isCorrect = optionIdx === currentQuestion.correctIndex
    if (isCorrect) {
      setScore((prev) => prev + 1)
    }
    setAnswersLog((prev) => [
      ...prev,
      {
        id: currentQuestion.id,
        topic: currentQuestion.topic,
        question: currentQuestion.question,
        isCorrect,
      },
    ])
  }

  const handleNext = () => {
    if (!hasAnswered) return
    if (currentIndex + 1 < totalQuestions) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedIndex(null)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setSelectedIndex(null)
    setScore(0)
    setAnswersLog([])
    setIsFinished(false)
  }

  if (isFinished) {
    const percentage = Math.round((score / totalQuestions) * 100)
    const performance = getPerformanceFeedback(score, totalQuestions)

    return (
      <div className="mx-auto max-w-3xl space-y-6">
        <section className="glass-panel rounded-3xl p-6 sm:p-10 text-center space-y-6 shadow-glow-blue">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/25 to-blue-600/25 border border-cyan-400/40 text-cyan-300 shadow-glow-cyan">
            <Award className="h-9 w-9" aria-hidden="true" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
              {performance.badge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
              {performance.title}
            </h1>
          </div>

          <div className="mx-auto max-w-xs rounded-2xl border border-cyan-400/30 bg-navy-950/80 p-5">
            <div className="text-xs uppercase tracking-wider text-slate-400">Your Final Score</div>
            <div className="mt-1 font-display text-4xl sm:text-5xl font-bold text-white">
              {score} <span className="text-2xl text-slate-400">/ {totalQuestions}</span>
            </div>
            <div className="mt-1 text-sm font-semibold text-cyan-300">{percentage}% Accuracy</div>
          </div>

          <div className={`rounded-2xl border p-4 text-sm sm:text-base leading-relaxed ${performance.tone}`}>
            {performance.message}
          </div>

          {/* Topic Breakdown */}
          <div className="text-left space-y-3 pt-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Question Summary
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {answersLog.map((entry, idx) => (
                <div
                  key={entry.id}
                  className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs sm:text-sm ${
                    entry.isCorrect
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100'
                      : 'border-rose-400/30 bg-rose-500/10 text-rose-100'
                  }`}
                >
                  <span className="truncate font-medium">
                    Q{idx + 1}. {entry.topic}
                  </span>
                  {entry.isCorrect ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-label="Correct" />
                  ) : (
                    <XCircle className="h-4 w-4 text-rose-400 shrink-0" aria-label="Incorrect" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 text-base font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 transition-all"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              Restart Quiz
            </button>

            <Link
              to="/frauds"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-navy-900/75 px-5 py-3 text-sm sm:text-base font-semibold text-slate-200 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <ShieldAlert className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Review Fraud Guides
            </Link>

            <Link
              to="/safety-tips"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-navy-900/75 px-5 py-3 text-sm sm:text-base font-semibold text-slate-200 hover:border-cyan-400/40 hover:text-white transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Safety Tips
            </Link>
          </div>
        </section>
      </div>
    )
  }

  const progressPercent = ((currentIndex + (hasAnswered ? 1 : 0)) / totalQuestions) * 100

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Quiz Header & Progress */}
      <section className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <BrainCircuit className="h-4 w-4" aria-hidden="true" />
            Cyber Awareness Quiz
          </div>
          <span className="text-sm font-mono font-semibold text-cyan-300">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded-full bg-navy-950 overflow-hidden border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Topic: {currentQuestion.topic}</span>
            <span>Current Score: {score}</span>
          </div>
        </div>

        {/* Question */}
        <h1 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug pt-1">
          {currentQuestion.question}
        </h1>

        {/* Options */}
        <div className="space-y-3 pt-1" role="radiogroup" aria-label="Quiz answer options">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedIndex === idx
            const isCorrectOption = idx === currentQuestion.correctIndex

            let buttonClasses =
              'border-slate-700/80 bg-navy-900/75 text-slate-200 hover:border-cyan-400/50 hover:bg-navy-800/85'

            if (hasAnswered) {
              if (isCorrectOption) {
                buttonClasses =
                  'border-emerald-400/65 bg-emerald-500/15 text-emerald-100'
              } else if (isSelected && !isCorrectOption) {
                buttonClasses =
                  'border-rose-400/65 bg-rose-500/15 text-rose-100'
              } else {
                buttonClasses = 'border-slate-800 bg-navy-950/50 text-slate-500'
              }
            }

            return (
              <button
                key={option}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left rounded-xl border p-4 text-sm sm:text-base transition-all flex items-start justify-between gap-3 ${buttonClasses}`}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="leading-relaxed">{option}</span>
                </div>

                {hasAnswered && isCorrectOption && (
                  <CheckCircle2
                    className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-label="Correct answer"
                  />
                )}
                {hasAnswered && isSelected && !isCorrectOption && (
                  <XCircle
                    className="h-5 w-5 text-rose-400 shrink-0 mt-0.5"
                    aria-label="Your incorrect selection"
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Immediate Feedback + Explanation */}
        {hasAnswered && (
          <div
            role="status"
            className={`rounded-2xl border p-5 space-y-2 ${
              selectedIndex === currentQuestion.correctIndex
                ? 'border-emerald-400/40 bg-emerald-500/10'
                : 'border-rose-400/40 bg-rose-500/10'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-base">
              {selectedIndex === currentQuestion.correctIndex ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="text-emerald-200">Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-rose-400 shrink-0" aria-hidden="true" />
                  <span className="text-rose-200">Incorrect</span>
                </>
              )}
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Next Button */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={handleRestart}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-navy-900/70 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Restart
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={!hasAnswered}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-3 text-sm sm:text-base font-bold text-navy-950 shadow-glow-cyan hover:from-cyan-300 hover:to-blue-500 disabled:opacity-40 disabled:pointer-events-none transition-all"
          >
            {currentIndex + 1 < totalQuestions ? 'Next Question' : 'View Final Score'}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  )
}
