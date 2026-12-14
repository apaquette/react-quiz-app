import { useState, useEffect } from "react";

const STORAGE_KEY = "quiz-results";

export default function useQuizResults() {
    const [results, setResults] = useState(() => {
        const storedResults = localStorage.getItem(STORAGE_KEY);

        if (!storedResults) {
            return {};
        }

        try {
            return JSON.parse(storedResults);
        } catch {
            return {};
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(results));
    }, [results]);

    function saveResult(quizId, result) {
        setResults(prevResults => ({
            ...prevResults,
            [quizId]: result
        }));
    }

    return {
        results,
        saveResult
    };
}