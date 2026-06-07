import { Component } from '@angular/core';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
questions = [
  {
    question: 'What is Angular?',
    options: ['Framework', 'Database', 'Browser', 'OS'],
    answer: 'Framework'
  },
  {
    question: 'Who developed Angular?',
    options: ['Google', 'Microsoft', 'Facebook', 'Amazon'],
    answer: 'Google'
  },
  {
    question: 'Which language is mainly used in Angular?',
    options: ['TypeScript', 'Python', 'Java', 'C++'],
    answer: 'TypeScript'
  },
  {
    question: 'Angular applications are built using?',
    options: ['Components', 'Tables', 'Databases', 'Servers'],
    answer: 'Components'
  },
  {
    question: 'Which directive is used for loops?',
    options: ['*ngFor', '*ngIf', '*ngModel', '*ngLoop'],
    answer: '*ngFor'
  },
  {
    question: 'Which directive is used for conditions?',
    options: ['*ngIf', '*ngFor', '*ngSwitch', '*ngModel'],
    answer: '*ngIf'
  },
  {
    question: 'What command creates a new Angular project?',
    options: ['ng new', 'ng create', 'ng app', 'ng start'],
    answer: 'ng new'
  },
  {
    question: 'What command runs an Angular app?',
    options: ['ng serve', 'ng run', 'ng start', 'ng build'],
    answer: 'ng serve'
  },
  {
    question: 'What is data binding?',
    options: ['Syncing data and UI', 'Database connection', 'Styling', 'Hosting'],
    answer: 'Syncing data and UI'
  },
  {
    question: 'Which file contains component logic?',
    options: ['.ts', '.html', '.css', '.json'],
    answer: '.ts'
  },
  {
    question: 'Which file contains UI design?',
    options: ['.html', '.ts', '.css', '.json'],
    answer: '.html'
  },
  {
    question: 'Which file contains styling?',
    options: ['.css', '.ts', '.html', '.json'],
    answer: '.css'
  },
  {
    question: 'What is interpolation syntax?',
    options: ['{{ }}', '[ ]', '( )', '*ng'],
    answer: '{{ }}'
  },
  {
    question: 'Which symbol is used for event binding?',
    options: ['( )', '[ ]', '{{ }}', '{ }'],
    answer: '( )'
  },
  {
    question: 'Which symbol is used for property binding?',
    options: ['[ ]', '( )', '{{ }}', '{ }'],
    answer: '[ ]'
  },
  {
    question: 'What is two-way binding directive?',
    options: ['ngModel', 'ngIf', 'ngFor', 'ngClass'],
    answer: 'ngModel'
  },
  {
    question: 'Angular follows which architecture?',
    options: ['Component-based', 'Monolithic', 'Client-server', 'MVC only'],
    answer: 'Component-based'
  },
  {
    question: 'Which file is the root component?',
    options: ['app.component.ts', 'main.ts', 'index.html', 'styles.css'],
    answer: 'app.component.ts'
  },
  {
    question: 'Which command generates a component?',
    options: ['ng generate component', 'ng create component', 'ng add component', 'ng build component'],
    answer: 'ng generate component'
  },
  {
    question: 'What is used to share data across components?',
    options: ['Service', 'CSS', 'HTML', 'Pipe'],
    answer: 'Service'
  },
  {
    question: 'What is a service in Angular?',
    options: ['Reusable business logic', 'Database', 'HTML page', 'CSS file'],
    answer: 'Reusable business logic'
  },
  {
    question: 'What is routing used for?',
    options: ['Navigation', 'Styling', 'Database', 'Testing'],
    answer: 'Navigation'
  },
  {
    question: 'Which module handles routing?',
    options: ['RouterModule', 'FormsModule', 'HttpModule', 'CoreModule'],
    answer: 'RouterModule'
  },
  {
    question: 'What is SPA?',
    options: ['Single Page Application', 'Simple Program App', 'Server Program App', 'Static Page App'],
    answer: 'Single Page Application'
  },
  {
    question: 'Angular CLI stands for?',
    options: ['Command Line Interface', 'Code Level Integration', 'Command Logic Interface', 'Core Language Interface'],
    answer: 'Command Line Interface'
  },
  {
    question: 'What is npm?',
    options: ['Node Package Manager', 'New Project Manager', 'Network Package Manager', 'Node Program Module'],
    answer: 'Node Package Manager'
  },
  {
    question: 'What is Node.js?',
    options: ['JavaScript Runtime', 'Database', 'Framework', 'Browser'],
    answer: 'JavaScript Runtime'
  },
  {
    question: 'Which command installs packages?',
    options: ['npm install', 'npm start', 'npm create', 'npm run'],
    answer: 'npm install'
  },
  {
    question: 'What is TypeScript?',
    options: ['Superset of JavaScript', 'Database', 'Framework', 'Server'],
    answer: 'Superset of JavaScript'
  },
  {
    question: 'Which lifecycle hook runs first?',
    options: ['ngOnInit', 'ngDestroy', 'ngAfterViewInit', 'ngCheck'],
    answer: 'ngOnInit'
  },
  {
    question: 'What is a pipe used for?',
    options: ['Data transformation', 'Navigation', 'Styling', 'Testing'],
    answer: 'Data transformation'
  },
  {
    question: 'Which pipe converts text to uppercase?',
    options: ['uppercase', 'lowercase', 'currency', 'date'],
    answer: 'uppercase'
  },
  {
    question: 'Which pipe formats dates?',
    options: ['date', 'currency', 'uppercase', 'json'],
    answer: 'date'
  },
  {
    question: 'What is dependency injection?',
    options: ['Providing dependencies automatically', 'Styling', 'Routing', 'Testing'],
    answer: 'Providing dependencies automatically'
  },
  {
    question: 'Angular uses which package manager?',
    options: ['npm', 'pip', 'composer', 'gem'],
    answer: 'npm'
  },
  {
    question: 'HTML stands for?',
    options: ['Hyper Text Markup Language', 'High Text Machine Language', 'Home Tool Markup Language', 'Hyper Tool Markup Language'],
    answer: 'Hyper Text Markup Language'
  },
  {
    question: 'CSS stands for?',
    options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Color Style Sheets', 'Computer Style Sheets'],
    answer: 'Cascading Style Sheets'
  },
  {
    question: 'JavaScript is a?',
    options: ['Programming Language', 'Database', 'Server', 'OS'],
    answer: 'Programming Language'
  },
  {
    question: 'Which HTML tag creates a button?',
    options: ['button', 'btn', 'click', 'inputbutton'],
    answer: 'button'
  },
  {
    question: 'Which HTML tag creates a hyperlink?',
    options: ['a', 'link', 'href', 'url'],
    answer: 'a'
  },
  {
    question: 'Which CSS property changes text color?',
    options: ['color', 'background', 'font-size', 'margin'],
    answer: 'color'
  },
  {
    question: 'Which CSS property changes background color?',
    options: ['background-color', 'color', 'font-size', 'padding'],
    answer: 'background-color'
  },
  {
    question: 'Which JavaScript keyword declares a variable?',
    options: ['let', 'html', 'css', 'style'],
    answer: 'let'
  },
  {
    question: 'Which symbol is used for comments in JavaScript?',
    options: ['//', '<!--', '#', '**'],
    answer: '//'
  },
  {
    question: 'Which method displays output in console?',
    options: ['console.log()', 'print()', 'echo()', 'display()'],
    answer: 'console.log()'
  },
  {
    question: 'Which operator checks equality?',
    options: ['===', '=', '!=', '<>'],
    answer: '==='
  },
  {
    question: 'What is an array?',
    options: ['Collection of values', 'Single value', 'Function', 'Class'],
    answer: 'Collection of values'
  },
  {
    question: 'Which loop repeats through arrays?',
    options: ['for', 'switch', 'if', 'try'],
    answer: 'for'
  },
  {
    question: 'What is Git used for?',
    options: ['Version Control', 'Styling', 'Database', 'Hosting'],
    answer: 'Version Control'
  },
  {
    question: 'What is GitHub?',
    options: ['Code Repository Platform', 'Database', 'Browser', 'Framework'],
    answer: 'Code Repository Platform'
  }
];
  
  currentQuestion = 0;
  selectedAnswer = '';
  score = 0;
  quizCompleted = false;
  resultMessage = '';
  userName = '';
  rollNumber = '';
  ngOnInit() {
  this.userName = localStorage.getItem('userName') || '';
  this.rollNumber = localStorage.getItem('rollNumber') || '';
}
  nextQuestion() {
    if (
      this.selectedAnswer ===
      this.questions[this.currentQuestion].answer
    ) {
      this.score++;
    }

    this.selectedAnswer = '';

    if (
      this.currentQuestion <
      this.questions.length - 1
    ) {
      this.currentQuestion++;
    } else {

      this.quizCompleted = true;

      if (this.score >= 3) {
        this.resultMessage = 'Passed 🎉';
      } else {
        this.resultMessage = 'Try Again 😔';
      }
    }
  }

  restartQuiz() {
    this.currentQuestion = 0;
    this.score = 0;
    this.selectedAnswer = '';
    this.quizCompleted = false;
    this.resultMessage = '';
  }

}