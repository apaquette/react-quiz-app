import QuizCompleteImage from '../assets/quiz-complete.png';

export default function Summary({ userAnswers, questions, onBack }){
    const skippedAnswers = userAnswers.filter(answer => answer === null);
    const correctAnswers = userAnswers.filter((answer, index) => answer === questions[index].answers[0]);

    const skippedAnswersShare = Math.round(
        (skippedAnswers.length / userAnswers.length) * 100
    );

    const correctAnswersShare = Math.round(
        (correctAnswers.length / userAnswers.length) * 100
    );

    const incorrectAnswersShare = 100 - skippedAnswersShare - correctAnswersShare;


    return <div id="summary">
            <img src={QuizCompleteImage} alt="Trophy icon" />
            <h2>Quiz Complete</h2>
            <div id="summary-stats">
                <p>
                    <span className='number'>{skippedAnswersShare}%</span>
                    <span className='text'>skipped</span>
                </p>
                <p>
                    <span className='number'>{correctAnswersShare}%</span>
                    <span className='text'>correct</span>
                </p>
                <p>
                    <span className='number'>{incorrectAnswersShare}%</span>
                    <span className='text'>incorrect</span>
                </p>
            </div>
            <div className='summary-actions'>
                <button onClick={onBack}>
                    Back to Quizzes
                </button>
            </div>
            <ol>
                {userAnswers.map((answer, index) => {
                    let cssClass = 'user-answer';

                    if(answer === null){
                        cssClass += ' skipped';
                    }else if(answer === questions[index].answers[0]){
                        cssClass += ' correct';
                    }else{
                        cssClass += ' wrong';
                    }

                    return (
                        <li key={index}>
                            <h3>{index+1}</h3>
                            <p className='question'>{questions[index].text}</p>
                            <p className={cssClass}>{answer ?? 'Skipped'}</p>
                        </li>
                    );
                })}
            </ol>
        </div>
}