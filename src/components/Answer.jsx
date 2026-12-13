export default function Answer({answer, onSelectAnswer, state, disabled}){
    return <li className="answer">
        <button 
            className={state} 
            onClick={() => onSelectAnswer(answer)} 
            disabled={disabled}
        >
            {answer}
        </button>
    </li>
}