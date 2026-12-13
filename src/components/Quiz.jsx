import { useState, useCallback } from "react";

import QuizCompleteImage from '../assets/quiz-complete.png';
import Question from "./Question";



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
        return <div id="summary">
            <img src={QuizCompleteImage} alt="Trophy icon" />
            <h2>Quiz Complete</h2>
        </div>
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
