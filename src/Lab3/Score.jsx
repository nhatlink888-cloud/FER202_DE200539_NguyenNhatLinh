import React, { Component } from 'react';

class Score extends Component {
  render() {
    const { score, questions } = this.props;

    return (
      <div className="score-container">
        <div className="results-columns">
          {questions.map((q, index) => (
            <div key={index} className="result-column">
              <h2 className="question-title-header">Question {index + 1}</h2>
              <p className="question-body-text">{q.question}</p>
              
              <div className="options-bordered-box">
                {q.options.map((option, optIndex) => (
                  <div key={optIndex} className="option-row-item">
                    <a 
                      href="#" 
                      className="option-hyperlink"
                      onClick={(e) => e.preventDefault()}
                    >
                      {option}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="score-summary-text">
          <h1 className="quiz-ended-title">Quiz Ended</h1>
          <h1 className="score-title">Your Score: {score}</h1>
        </div>
      </div>
    );
  }
}

export default Score;
