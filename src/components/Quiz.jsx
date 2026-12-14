
import { use, useEffect, useRef } from "react";

import Question from "./Question";
import Summary from "./Summary";

import { QuizContext } from "../store/quizzes";

export default function Quiz({ onExitQuiz, onComplete, quizTitle }) {
    const { index, questions, userAnswers } = use(QuizContext);

    const completionHandled = useRef(false);

    useEffect(() => {
        if (
            index === questions.length &&
            !completionHandled.current
        ) {
            completionHandled.current = true;
            onComplete(userAnswers);
        }
    }, [index, questions.length, userAnswers, onComplete]);

    return (
        <div id="quiz">
            {index === questions.length ? (
                <Summary
                    userAnswers={userAnswers}
                    questions={questions}
                    quizTitle={quizTitle}
                    onBack={onExitQuiz}
                />
            ) : (
                <Question key={index} />
            )}
        </div>
    );
}
