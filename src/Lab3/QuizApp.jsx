import React, { Component } from 'react';
import Question from './Question';
import Score from './Score';

class QuizApp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris"
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter"
        }
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false
    };
  }

  handleAnswer = (selectedAnswer) => {
    const { questions, currentQuestion, score } = this.state;
    const isCorrect = selectedAnswer === questions[currentQuestion].answer;

    this.setState(
      {
        score: isCorrect ? score + 1 : score
      },
      () => {
        if (currentQuestion + 1 < questions.length) {
          this.setState({
            currentQuestion: currentQuestion + 1
          });
        } else {
          this.setState({
            quizEnd: true
          });
        }
      }
    );
  };

  render() {
    const { questions, currentQuestion, score, quizEnd } = this.state;

    return (
      <div className="quiz-app-container">
        {!quizEnd ? (
          <Question
            question={questions[currentQuestion]}
            currentNum={currentQuestion + 1}
            onAnswer={this.handleAnswer}
          />
        ) : (
          <Score
            questions={questions}
            score={score}
          />
        )}
      </div>
    );
  }
}

export default QuizApp;
