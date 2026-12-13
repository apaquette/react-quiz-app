import QuestionTimer from "./QuestionTimer";
import Answers from "./Answers";

export default function Question({
    question, 
    answers, 
    onSelectAnswer, 
    selectedAnswer, 
    answerState,
    onSkipAnswer
}) {
    return <div id="question">
            <QuestionTimer 
                timeout={10000} 
                onTimeout={onSkipAnswer} 
            />
            <h2>{question}</h2>
            <Answers
                answers={answers} 
                selectedAnswer={selectedAnswer} 
                answerState={answerState}
                onSelect={onSelectAnswer}
            />
        </div>
}