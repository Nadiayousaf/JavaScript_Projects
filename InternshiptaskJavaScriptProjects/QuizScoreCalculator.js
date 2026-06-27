function isAnswerCorrect(question,userAnswer){
  return userAnswer.answer===question.correctAnswer;

};
function countCorrectAnswers(questions,userAnswers){
   let count=0;
    for (const userAnswer of userAnswers) {
    const question = questions.find(q => q.id === userAnswer.questionId);
    if (question && isAnswerCorrect(question, userAnswer)) {
      count += 1;
    }
  }
  return count;
}

function calculatePercentage(correctCount,totalQuestions){
  if (totalQuestions===0)return 0;
  return (correctCount / totalQuestions)* 100;
 }
function getResultMessage(percentage) {
    if (percentage >= 80) {
        return "Excellent job! You mastered this quiz.";
    } else if (percentage >= 50) {
        return "Good effort! You passed.";
    } else {
        return "Keep practicing! Try again to improve your score.";
    }
}
function createQuizResult(questions, userAnswers) {
    const correctCount = countCorrectAnswers(questions, userAnswers);
    const totalQuestions = questions.length;
    const percentage = calculatePercentage(correctCount, totalQuestions);
    const message = getResultMessage(percentage);

     return {
        correctCount: correctCount,
        totalQuestions: totalQuestions,
        percentage: percentage,
        message: message
    };
}


const questions = [
  { id: 1, correctAnswer: 'B' },
  { id: 2, correctAnswer: 'A' },
  { id: 3, correctAnswer: 'D' },
  { id: 4, correctAnswer: 'C' },
];

const userAnswers = [
  { questionId: 1, answer: 'B' },
  { questionId: 2, answer: 'C' },
  { questionId: 3, answer: 'D' },
  { questionId: 4, answer: 'C' },
];

console.log(createQuizResult(questions, userAnswers));
console.log(countCorrectAnswers(questions, userAnswers));
console.log(calculatePercentage(3, questions.length));

const partialAnswers = [{ questionId: 1, answer: 'B' }];
console.log(createQuizResult(questions, partialAnswers));