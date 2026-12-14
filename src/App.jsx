import { useState } from "react";

import Header from "./components/Header";
import Quiz from "./components/Quiz";
import Home from "./components/Home";

import { QUIZZES } from "./quizzes";

import QuizContextProvider from "./store/quizzes";

function App() {
    const [selectedQuizId, setSelectedQuizId] = useState(null);

    const selectedQuiz = QUIZZES.find(
        quiz => quiz.id === selectedQuizId
    );

    function handleExitQuiz(){
        setSelectedQuizId(null);
    }

    return (
        <>
            <Header />

            {selectedQuiz ? (
                <QuizContextProvider 
                    key={selectedQuiz.id}
                    questions={selectedQuiz.questions}
                >
                    <Quiz onExitQuiz={handleExitQuiz} />
                </QuizContextProvider>
            ) : (
                <Home 
                    quizzes={QUIZZES} 
                    onSelectQuiz={setSelectedQuizId} 
                />
            )
            }
        </>
    );
}

export default App;
