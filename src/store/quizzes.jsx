import { 
    useState, 
    createContext, 
    useCallback,
    useEffect,
    useRef
} from "react";

import Summary from "../components/Summary";

const DEFAULT_ANSWER = {
        selectedAnswer: '',
        isCorrect: null
    };

export const QuizContext = createContext({
        index: 0,
        userAnswers: [],
        questions: [],
        selectedAnswer: DEFAULT_ANSWER.selectedAnswer,
        answerState: '',
        selectAnswer: () => {},
        skipAnswer: () => {},
    }
)

export default function QuizContextProvider({ children, questions }){
    const [ userAnswers, setUserAnswers ] = useState([]);
    const [ answer, setAnswer ] = useState(DEFAULT_ANSWER);

    const activeQuestionIndex = userAnswers.length;

    const revealTimer = useRef(null);
    const submitTimer = useRef(null);

    useEffect(() => {
        return () => {
            clearTimeout(revealTimer.current);
            clearTimeout(submitTimer.current);
        }
    }, []);

    const selectAnswer = useCallback((selectedAnswer) => {
        const correctAnswer = questions[activeQuestionIndex].answers[0];

        setAnswer({
            selectedAnswer,
            isCorrect: null
        });

        revealTimer.current = setTimeout(() => {
            setAnswer({
                selectedAnswer,
                isCorrect: selectedAnswer === correctAnswer
            });

            submitTimer.current = setTimeout(() => {
                setUserAnswers((prevAnswers) =>{
                    return [...prevAnswers, selectedAnswer];
                });

                setAnswer(DEFAULT_ANSWER);
            }, 2000)
        }, 1000);
        
    }, [questions, activeQuestionIndex]);

    const skipAnswer = useCallback(() => {
        setUserAnswers((prevAnswers) => [
            ...prevAnswers,
            null
        ]);

        setAnswer({
            selectedAnswer: '',
            isCorrect: null
        });
    }, []);

    let answerState = '';

    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerState = answer.isCorrect ? 'correct' : 'wrong';
    } else if (answer.selectedAnswer) {
        answerState = 'selected';
    }

    if (activeQuestionIndex === questions.length) {
        return (
            <Summary
                userAnswers={userAnswers}
                questions={questions}
            />
        );
    }


    if(activeQuestionIndex === questions.length){
        return <Summary userAnswers={userAnswers} questions={questions} />
    }
    
    const contextValue = {
        index: activeQuestionIndex,
        userAnswers,
        questions,

        selectedAnswer: answer.selectedAnswer,
        answerState,

        selectAnswer,
        skipAnswer,
    };
    return <QuizContext.Provider value={contextValue}>
        <div id="quiz">
            {children}
        </div>
    </QuizContext.Provider>
}