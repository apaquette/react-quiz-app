import { useState } from "react"

import Answer from "./Answer";
import QUESTIONS from '../questions';

function shuffle(){
    return Math.random() - 0.5;
}

export default function Quiz(){
    const [ userAnswers, setUserAnswers ] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const activeQuestion = QUESTIONS[activeQuestionIndex];
    const shuffledAnswers = [...activeQuestion.answers].sort(shuffle);


    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevAnswers) =>{
            return [...prevAnswers, selectedAnswer];
        });
    }

    return <div id="quiz">
        <div id="question">
            <h2>{activeQuestion.text}</h2>
            <ul id="answers">
                {shuffledAnswers.map((answer => <Answer answer={answer} onSelectAnswer={handleSelectAnswer} />))}
            </ul>
        </div>
    </div>
}