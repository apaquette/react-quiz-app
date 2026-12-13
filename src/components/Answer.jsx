export default function Answer({answer, onSelectAnswer}){
    return <li key={answer} className="answer">
        <button onClick={() => onSelectAnswer(answer)}>
            {answer}
        </button>
    </li>
}