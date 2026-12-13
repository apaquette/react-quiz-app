import { useState } from "react";

import QuizCompleteImage from '../assets/quiz-complete.png';
import Answer from "./Answer";

function shuffle(){
    return Math.random() - 0.5;
}

export default function Quiz({questions}){
    const [ userAnswers, setUserAnswers ] = useState([]);
    const activeQuestionIndex = userAnswers.length;
    const quizIsComplete = activeQuestionIndex === questions.length;


    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevAnswers) =>{
            return [...prevAnswers, selectedAnswer];
        });
    }

    if(quizIsComplete){
        return <div id="summary">
            <img src={QuizCompleteImage} alt="Trophy icon" />
            <h2>Quiz Complete</h2>
        </div>
    }

        const activeQuestion = questions[activeQuestionIndex];
    const shuffledAnswers = [...activeQuestion.answers].sort(shuffle);

    return <div id="quiz">
        <div id="question">
            <h2>{activeQuestion.text}</h2>
            <ul id="answers">
                {shuffledAnswers.map((answer => <Answer answer={answer} onSelectAnswer={handleSelectAnswer} />))}
            </ul>
        </div>
    </div>
}