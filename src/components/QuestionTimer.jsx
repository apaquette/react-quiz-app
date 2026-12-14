import { use, useState, useEffect } from "react";

import { QuizContext } from "../store/quizzes";

export default function QuestionTimer() {
    const {
        index,
        selectedAnswer,
        answerState,
        skipAnswer
    } = use(QuizContext);

    const timeout = answerState === 'correct' || answerState === 'wrong'
        ? 2000
        : selectedAnswer !== '' ? 1000 : 10000;

    const [remainingTime, setRemainingTime] = useState(timeout);

    // Manage the countdown.
    useEffect(() => {
        setRemainingTime(timeout);

        const interval = setInterval(() => {
            setRemainingTime(prev => Math.max(0, prev - 100));
        }, 100);

        return () => clearInterval(interval);
    }, [timeout, index]);

    // Manage question skipping.
    useEffect(() => {
        if (selectedAnswer !== '') {
            return;
        }

        const timer = setTimeout(skipAnswer, timeout);

        return () => clearTimeout(timer);
    }, [timeout, index, selectedAnswer, skipAnswer]);

    return (
        <progress
            id="question-time"
            max={timeout}
            value={remainingTime}
            className={answerState}
        />
    );
}