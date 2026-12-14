export default function Home({ quizzes, onSelectQuiz }) {
    return (
        <main id="home">
            <div className="home-heading">
                <h2>Choose a Quiz</h2>
                <p>Select a quiz below to test your knowledge.</p>
            </div>

            {quizzes.length > 0 ? (
                <ul className="quiz-list">
                    {quizzes.map((quiz) => (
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
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="home-empty">
                    No quizzes are currently available.
                </p>
            )}
        </main>
    );
}