import { useState } from "react"

import Answer from "./Answer";
import QUESTIONS from '../questions';

export default function Quiz(){
    const [ userAnswers, setUserAnswers ] = useState([]);

    const activeQuestionIndex = userAnswers.length;
    const activeQuestion = QUESTIONS[activeQuestionIndex];

    function handleSelectAnswer(selectedAnswer) {
        setUserAnswers((prevAnswers) =>{
            return [...prevAnswers, selectedAnswer];
        });
    }

    return <div id="quiz">
        <div id="question">
            <h2>{activeQuestion.text}</h2>
            <ul id="answers">
                {activeQuestion.answers.map((answer => <Answer answer={answer} onSelectAnswer={handleSelectAnswer} />))}
            </ul>
        </div>
    </div>
}