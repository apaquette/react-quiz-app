
function getCorrectPercentage(result) {
    const correctAnswers = result.userAnswers.filter(
        (answer, index) =>
            answer !== null &&
            answer === result.questions[index]?.answers[0]
    );

    return Math.round(
        (correctAnswers.length / result.questions.length) * 100
    );
}

function formatDate(dateString) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) {
        return "Unknown date";
    }

    return date.toLocaleDateString();
}

export default function Home({
    quizzes,
    results = {},
    onSelectQuiz,
    onReviewResult
}) {
    return (
        <main id="home">
            <div className="home-heading">
                <h2>Choose a Quiz</h2>
                <p>Select a quiz below to test your knowledge.</p>
            </div>

            {quizzes.length > 0 ? (
                <ul className="quiz-list">
                    {quizzes.map(quiz => {
                        const result = results[quiz.id];

                        return (
                            <li key={quiz.id}>
                                <button
                                    type="button"
                                    className="quiz-card"
                                    onClick={() => onSelectQuiz(quiz.id)}
                                >
                                    <div className="quiz-card-content">
                                        <h3>{quiz.title}</h3>
                                        <p>{quiz.description}</p>
                                    </div>

                                    <div className="quiz-card-footer">
                                        <span className="quiz-card-count">
                                            {quiz.questions.length} questions
                                        </span>

                                        <span className="quiz-card-action">
                                            Start Quiz <span aria-hidden="true">→</span>
                                        </span>
                                    </div>
                                </button>

                                {result && (
                                    <div className="quiz-last-result">
                                        <p>
                                            Last attempt:{" "}
                                            {formatDate(result.completedAt)}
                                            {" · "}
                                            {getCorrectPercentage(result)}% correct
                                        </p>

                                        <button
                                            type="button"
                                            className="quiz-review-button"
                                            onClick={() => onReviewResult(quiz.id)}
                                        >
                                            Review Last Results
                                        </button>
                                    </div>
                                )}
                            </li>
                        );
                    })}
                </ul>
            ) : (
                <p className="home-empty">
                    No quizzes are currently available.
                </p>
            )}
        </main>
    );
}
