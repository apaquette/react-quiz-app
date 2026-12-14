
import { useState } from "react";

import Header from "./components/Header";
import Home from "./components/Home";
import Quiz from "./components/Quiz";
import Summary from "./components/Summary";

import { QUIZZES } from "./quizzes";

import QuizContextProvider from "./store/quizzes";

import useQuizResults from "./hooks/useQuizResults";
import createQuizResult from "./utils/createQuizResult";

function App() {
    const [selectedQuizId, setSelectedQuizId] = useState(null);
    const [reviewingQuizId, setReviewingQuizId] = useState(null);

    const { results, saveResult } = useQuizResults();

    const selectedQuiz = QUIZZES.find(
        quiz => quiz.id === selectedQuizId
    );

    const previousResult = reviewingQuizId
        ? results[reviewingQuizId]
        : null;

    // Start a new quiz.
    function handleSelectQuiz(quizId) {
        setReviewingQuizId(null);
        setSelectedQuizId(quizId);
    }

    // Return home from an active quiz.
    function handleExitQuiz() {
        setSelectedQuizId(null);
    }

    // Save the completed quiz.
    function handleCompleteQuiz(userAnswers) {
        const result = createQuizResult(selectedQuiz, userAnswers);

        saveResult(selectedQuiz.id, result);
    }

    // Review a previously completed quiz.
    function handleReviewResult(quizId) {
        setSelectedQuizId(null);
        setReviewingQuizId(quizId);
    }

    // Return home from previous results.
    function handleExitReview() {
        setReviewingQuizId(null);
    }

    return (
        <>
            <Header />

            {selectedQuiz ? (
                <QuizContextProvider
                    key={selectedQuiz.id}
                    questions={selectedQuiz.questions}
                >
                    <Quiz
                        onExitQuiz={handleExitQuiz}
                        onComplete={handleCompleteQuiz}
                        quizTitle={selectedQuiz.title}
                    />
                </QuizContextProvider>
            ) : previousResult ? (
                <div id="quiz">
                    <Summary
                        heading="Previous Results"
                        quizTitle={previousResult.quizTitle}
                        completedAt={previousResult.completedAt}
                        userAnswers={previousResult.userAnswers}
                        questions={previousResult.questions}
                        onBack={handleExitReview}
                    />
                </div>
            ) : (
                <Home
                    quizzes={QUIZZES}
                    results={results}
                    onSelectQuiz={handleSelectQuiz}
                    onReviewResult={handleReviewResult}
                />
            )}
        </>
    );
}

export default App;
