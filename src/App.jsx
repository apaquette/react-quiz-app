import Header from "./components/Header";
import Quiz from "./components/Quiz";
import QUESTIONS from "./questions";

function App() {
    return <>
            <Header />
            <Quiz questions={QUESTIONS} />
        </>
}

export default App;
