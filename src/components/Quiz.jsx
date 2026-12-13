import { useState, useCallback } from "react";

import QuizCompleteImage from '../assets/quiz-complete.png';
import Question from "./Question";



export default function Quiz({questions}){
    const [ answerState, setAnswerState] = useState('');
    const [ userAnswers, setUserAnswers ] = useState([]);
    const activeQuestionIndex = answerState === '' ? userAnswers.length : userAnswers.length - 1;

    const handleSelectAnswer = useCallback((selectedAnswer) => {
        setAnswerState('selected');
        setUserAnswers((prevAnswers) =>{
            return [...prevAnswers, selectedAnswer];
        });
        setTimeout(() =>{
            if(selectedAnswer === questions[activeQuestionIndex].answers[0]){
                setAnswerState('correct');
            }else{
                setAnswerState('wrong');
            }
            
            setTimeout(() =>{
                setAnswerState('');
            }, 2000);
        },1000);
    }, [activeQuestionIndex]);
    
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
            selectedAnswer={userAnswers[userAnswers.length - 1]}
            answerState={answerState}
            onSkipAnswer={handleSkipAnswer}
        />
    </div>
}
