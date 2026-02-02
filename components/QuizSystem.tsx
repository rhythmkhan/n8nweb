import React, { useState } from 'react';
import { Check, X, Award } from 'lucide-react';
import { motion } from 'framer-motion';

interface Question {
    id: string;
    question: string;
    options: string[];
    correctAnswer: number;
}

interface QuizSystemProps {
    courseId: string;
    lessonId: string;
}

const QuizSystem: React.FC<QuizSystemProps> = ({ courseId, lessonId }) => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [showResults, setShowResults] = useState(false);
    const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

    const questions: Question[] = [
        {
            id: '1',
            question: 'What is n8n?',
            options: [
                'A programming language',
                'A workflow automation tool',
                'A database system',
                'A web framework'
            ],
            correctAnswer: 1
        },
        {
            id: '2',
            question: 'Which node type starts a workflow in n8n?',
            options: [
                'Action node',
                'Trigger node',
                'Function node',
                'HTTP node'
            ],
            correctAnswer: 1
        },
        {
            id: '3',
            question: 'What does API stand for?',
            options: [
                'Automated Program Interface',
                'Application Programming Interface',
                'Advanced Protocol Integration',
                'Automated Processing Instruction'
            ],
            correctAnswer: 1
        }
    ];

    const handleAnswer = (answerIndex: number) => {
        setSelectedAnswer(answerIndex);

        if (answerIndex === questions[currentQuestion].correctAnswer) {
            setScore(score + 1);
        }

        setAnsweredQuestions([...answeredQuestions, answerIndex]);

        setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                setCurrentQuestion(currentQuestion + 1);
                setSelectedAnswer(null);
            } else {
                setShowResults(true);
            }
        }, 1500);
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setSelectedAnswer(null);
        setScore(0);
        setShowResults(false);
        setAnsweredQuestions([]);
    };

    if (showResults) {
        const percentage = Math.round((score / questions.length) * 100);
        const passed = percentage >= 70;

        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-xl border border-gray-200 p-8 text-center"
            >
                <Award className={`mx-auto mb-4 ${passed ? 'text-green-600' : 'text-orange-600'}`} size={64} />
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {passed ? '🎉 Congratulations!' : 'Keep Learning!'}
                </h2>
                <p className="text-xl text-gray-600 mb-6">
                    You scored <span className="font-bold text-accent-violet">{score}/{questions.length}</span> ({percentage}%)
                </p>
                <p className="text-gray-600 mb-6">
                    {passed
                        ? 'Great job! You\'ve passed the quiz and can move to the next lesson.'
                        : 'You need 70% to pass. Review the material and try again!'}
                </p>
                <div className="flex gap-3 justify-center">
                    <button
                        onClick={resetQuiz}
                        className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
                    >
                        Retake Quiz
                    </button>
                    {passed && (
                        <button className="px-6 py-3 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                            Next Lesson →
                        </button>
                    )}
                </div>
            </motion.div>
        );
    }

    const question = questions[currentQuestion];

    return (
        <div className="bg-white rounded-xl border border-gray-200 p-8">
            {/* Progress */}
            <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">
                        Question {currentQuestion + 1} of {questions.length}
                    </span>
                    <span className="text-sm font-medium text-accent-violet">
                        Score: {score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)}
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                        className="bg-gradient-to-r from-accent-violet to-accent-cyan h-2 rounded-full transition-all"
                        style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    ></div>
                </div>
            </div>

            {/* Question */}
            <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
            >
                <h3 className="text-2xl font-bold text-gray-900 mb-6">{question.question}</h3>

                {/* Options */}
                <div className="space-y-3">
                    {question.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === question.correctAnswer;
                        const showFeedback = selectedAnswer !== null;

                        return (
                            <button
                                key={index}
                                onClick={() => handleAnswer(index)}
                                disabled={selectedAnswer !== null}
                                className={`w-full p-4 rounded-lg border-2 text-left transition ${showFeedback
                                        ? isCorrect
                                            ? 'border-green-500 bg-green-50'
                                            : isSelected
                                                ? 'border-red-500 bg-red-50'
                                                : 'border-gray-200 bg-gray-50'
                                        : 'border-gray-200 hover:border-accent-violet hover:bg-purple-50'
                                    } ${selectedAnswer !== null ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-medium text-gray-900">{option}</span>
                                    {showFeedback && isCorrect && (
                                        <Check className="text-green-600" size={24} />
                                    )}
                                    {showFeedback && isSelected && !isCorrect && (
                                        <X className="text-red-600" size={24} />
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
};

export default QuizSystem;
