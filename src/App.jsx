import Header from "./components/Header";
import Quiz from "./components/Quiz";
import REACTQUIZ from "./quizzes/react-quiz";

function App() {
    return <>
            <Header />
            <Quiz questions={REACTQUIZ} />
        </>
}

export default App;
