import { useRef } from "react";
import Answer from "./Answer";

function shuffle(){
    return Math.random() - 0.5;
}

export default function Answers({answers, selectedAnswer, answerState, onSelect}){
    const shuffledAnswers = useRef();

    if(!shuffledAnswers.current){
        shuffledAnswers.current = [...answers].sort(shuffle);
    }

    return <ul id="answers">
                {shuffledAnswers.current.map(((answer) => {
                    const isSelected = selectedAnswer === answer;

                    return <Answer
                        key={answer}
                        answer={answer} 
                        onSelectAnswer={onSelect} 
                        state={isSelected ? answerState : ''}
                        disabled={selectedAnswer !== ''}
                    />
                }))}
            </ul>
}