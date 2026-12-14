import Header from "./components/Header";
import Quiz from "./components/Quiz";
import REACTQUIZ from "./quizzes/react-quiz";
import QuizContextProvider from "./store/quizzes";

function App() {
    return (
        <>
            <Header />
            <QuizContextProvider questions={REACTQUIZ}>
                <Quiz />
            </QuizContextProvider>
        </>
    );
}

export default App;
