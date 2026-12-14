import { use } from "react";
import Question from "./Question";
import {QuizContext} from "../store/quizzes";


export default function Quiz(){
    const { index } = use(QuizContext);

    return (
        <Question key={index} />
    );
}
