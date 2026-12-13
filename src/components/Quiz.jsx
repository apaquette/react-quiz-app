import { useState, useCallback } from "react";
import Question from "./Question";
import Summary from "./Summary";


export default function Quiz({questions}){
    const [ userAnswers, setUserAnswers ] = useState([]);
    const activeQuestionIndex = userAnswers.length;

    const handleSelectAnswer = useCallback((selectedAnswer) => {
        setUserAnswers((prevAnswers) =>{
            return [...prevAnswers, selectedAnswer];
        });
    }, []);
    
    const handleSkipAnswer = useCallback(() => handleSelectAnswer(null), [handleSelectAnswer]);
    
    if(activeQuestionIndex === questions.length){
        return <Summary userAnswers={userAnswers} questions={questions} />
    }
    const activeQuestion = questions[activeQuestionIndex];
    return <div id="quiz">
        <Question
            key={activeQuestionIndex}
            question={activeQuestion.text}
            answers={activeQuestion.answers}
            onSelectAnswer={handleSelectAnswer}
            onSkipAnswer={handleSkipAnswer}
            correctAnswer={questions[activeQuestionIndex].answers[0]}
        />
    </div>
}
