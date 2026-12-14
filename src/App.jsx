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

    return (
        <>
            <Header />

            {selectedQuiz ? (
                <QuizContextProvider 
                    key={selectedQuiz.id}
                    questions={selectedQuiz.questions}
                >
                    <Quiz />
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
