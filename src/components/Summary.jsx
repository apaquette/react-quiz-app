
import QuizCompleteImage from '../assets/quiz-complete.png';

export default function Summary({
    userAnswers,
    questions,
    onBack,
    heading = "Quiz Complete",
    quizTitle,
    completedAt
}) {
    const skippedAnswers = userAnswers.filter(
        answer => answer === null
    );

    const correctAnswers = userAnswers.filter(
        (answer, index) =>
            answer === questions[index].answers[0]
    );

    const totalQuestions = questions.length;

    function getPercentage(count) {
        if (totalQuestions === 0) {
            return 0;
        }

        return Math.round((count / totalQuestions) * 100);
    }

    const skippedAnswersShare = getPercentage(skippedAnswers.length);
    const correctAnswersShare = getPercentage(correctAnswers.length);

    const incorrectAnswersShare = Math.max(
        0,
        100 - skippedAnswersShare - correctAnswersShare
    );

    return (
        <div id="summary">
            <img src={QuizCompleteImage} alt="Trophy icon" />

            <h2>{heading}</h2>

            {quizTitle && (
                <p className="summary-quiz-title">
                    {quizTitle}
                </p>
            )}

            {completedAt && (
                <p className="summary-completed-at">
                    Last completed: {new Date(completedAt).toLocaleString()}
                </p>
            )}

            <div id="summary-stats">
                <p>
                    <span className="number">{skippedAnswersShare}%</span>
                    <span className="text">skipped</span>
                </p>

                <p>
                    <span className="number">{correctAnswersShare}%</span>
                    <span className="text">correct</span>
                </p>

                <p>
                    <span className="number">{incorrectAnswersShare}%</span>
                    <span className="text">incorrect</span>
                </p>
            </div>
            {onBack && (
                <div className="summary-actions">
                    <button
                        type="button"
                        onClick={onBack}
                    >
                        Back to Quizzes
                    </button>
                </div>
            )}

            <ol>
                {questions.map((question, index) => {
                    const answer = userAnswers[index];

                    let cssClass = 'user-answer';

                    if (answer === null) {
                        cssClass += ' skipped';
                    } else if (answer === question.answers[0]) {
                        cssClass += ' correct';
                    } else {
                        cssClass += ' wrong';
                    }

                    return (
                        <li key={question.id ?? index}>
                            <h3>{index + 1}</h3>

                            <p className="question">
                                {question.text}
                            </p>

                            <p className={cssClass}>
                                {answer ?? 'Skipped'}
                            </p>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
