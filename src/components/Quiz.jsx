import { use } from "react";

import Question from "./Question";
import Summary from "./Summary";

import {QuizContext} from "../store/quizzes";



export default function Quiz(){
    const { index, questions, userAnswers } = use(QuizContext);

    if(index === questions.length){
        return <Summary userAnswers={userAnswers} questions={questions} />
    }

    return (
        <Question key={index} />
    );
}
