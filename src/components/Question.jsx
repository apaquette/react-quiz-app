import { useState } from "react";

import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";

export default function Question({
    question, 
    answers,
    onSelectAnswer,
    onSkipAnswer,
    correctAnswer
}) {
    const [answer, setAnswer] = useState({
        selectedAnswer: '',
        isCorrect: null
    });

    function handleSelectAnswer(answer){
        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        })

        setTimeout(() => {
            setAnswer({
                selectedAnswer: answer,
                isCorrect: answer === correctAnswer
            })

            setTimeout(() => {
                onSelectAnswer(answer);
            }, 2000);
        }, 1000)

    }

    let answerState = '';

    if(answer.selectedAnswer && answer.isCorrect !== null){
        answerState = answer.isCorrect ? 'correct' : 'wrong';
    }else if (answer.selectedAnswer){
        answerState = "selected";
    }

    return <div id="question">
            <QuestionTimer 
                timeout={10000} 
                onTimeout={onSkipAnswer} 
            />
            <h2>{question}</h2>
            <Answers
                answers={answers} 
                selectedAnswer={answer.selectedAnswer} 
                answerState={answerState}
                onSelect={handleSelectAnswer}
            />
        </div>
}