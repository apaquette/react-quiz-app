import { use } from "react";

import Question from "./Question";
import Summary from "./Summary";

import {QuizContext} from "../store/quizzes";



export default function Quiz({ onExitQuiz }){
    const { index, questions, userAnswers } = use(QuizContext);

    return (
        <div id="quiz">
            {index === questions.length ? (
                <Summary 
                    userAnswers={userAnswers} 
                    questions={questions}
                    onBack={onExitQuiz}
                />
            ) : (
                <Question key={index} />
            )
            }
        </div>
    );
}
