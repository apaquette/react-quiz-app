export default function createQuizResult(quiz, userAnswers) {
    return {
        quizTitle: quiz.title,
        completedAt: new Date().toISOString(),
        questions: quiz.questions,
        userAnswers: [...userAnswers]
    };
}