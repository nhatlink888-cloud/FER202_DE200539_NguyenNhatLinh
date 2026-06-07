import React, { Component } from 'react';

class Question extends Component {
  render() {
    const { question, currentNum, onAnswer } = this.props;

    if (!question) {
      return null;
    }

    return (
      <div className="question-container">
        <h2 className="question-title-header">Question {currentNum}</h2>
        <p className="question-body-text">{question.question}</p>
        
        <div className="options-bordered-box">
          {question.options.map((option, index) => (
            <div key={index} className="option-row-item">
              <a 
                href="#" 
                className="option-hyperlink"
                onClick={(e) => {
                  e.preventDefault();
                  onAnswer(option);
                }}
              >
                {option}
              </a>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Question;
