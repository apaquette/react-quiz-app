import Header from "./components/Header";
import Quiz from "./components/Quiz";
import { QUIZZES } from "./quizzes";
import QuizContextProvider from "./store/quizzes";

function App() {
    return (
        <>
            <Header />
            <QuizContextProvider questions={QUIZZES[0].questions}>
                <Quiz />
            </QuizContextProvider>
        </>
    );
}

export default App;
