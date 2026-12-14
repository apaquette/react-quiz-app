import { use, useMemo } from "react";

import Answer from "./Answer";
import { QuizContext } from "../store/quizzes";

function shuffle() {
    return Math.random() - 0.5;
}

export default function Answers() {
    const {
        index,
        questions,
        selectedAnswer,
        answerState,
        selectAnswer
    } = use(QuizContext);

    const answers = questions[index].answers;

    const shuffledAnswers = useMemo(
        () => [...answers].sort(shuffle),
        [index, answers]
    );

    return (
        <ul id="answers">
            {shuffledAnswers.map((answer) => {
                const isSelected = selectedAnswer === answer;

                return (
                    <Answer
                        key={answer}
                        answer={answer}
                        onSelectAnswer={selectAnswer}
                        state={isSelected ? answerState : ''}
                        disabled={selectedAnswer !== ''}
                    />
                );
            })}
        </ul>
    );
}