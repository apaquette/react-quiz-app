import { use } from "react";

import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";

import { QuizContext } from "../store/quizzes";

export default function Question() {
    const { index, questions } = use(QuizContext);
    const question = questions[index];

    return <div id="question">
            <QuestionTimer />
            <h2>{question.text}</h2>
            <Answers />
        </div>
}