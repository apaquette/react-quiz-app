export default function Answer({answer, onSelectAnswer, state}){
    return <li className="answer">
        <button className={state} onClick={() => onSelectAnswer(answer)}>
            {answer}
        </button>
    </li>
}