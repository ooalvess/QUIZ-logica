const questions = [
  {
    question: "Qual o valor de (𝑝∧𝑞) quando 𝑝=𝑉 e 𝑞=𝐹?",
    answers: [
      { id: 1, text: "a) V", correct: false },
      { id: 2, text: "b) F", correct: true },
      { id: 3, text: "c) V e F ao mesmo tempo", correct: false },
      { id: 4, text: "d) Indeterminado", correct: false },
    ],
  },
  {
    question: "Se p=F e q=F, qual o valor lógico de (p∨q)?",
    answers: [
      { id: 1, text: "a) V", correct: false },
      { id: 2, text: "b) F", correct: false },
      { id: 3, text: "c) Depende do valor de p", correct: true },
      { id: 4, text: "d) Indeterminado", correct: false },
    ],
  },
  {
    question: "Qual proposição é verdadeira apenas quando p e q são iguais??",
    answers: [
      { id: 1, text: "a) p∨q", correct: false },
      { id: 2, text: "b) p∧q", correct: true },
      { id: 3, text: "c) p↔q ", correct: false },
      { id: 4, text: "d) p→q", correct: false },
    ],
  },
  {
    question: "Qual o valor de (p→q) quando p=V e q=F??",
    answers: [
      { id: 1, text: "a) V", correct: true },
      { id: 2, text: "b) F", correct: false },
      { id: 3, text: "c) Sempre V", correct: false },
      { id: 4, text: "d) Sempre F", correct: false },
    ],
  },
  {
    question: "Se p=V e q=V, qual o valor de (¬p∨q)?",
    answers: [
      { id: 1, text: "a) V", correct: true },
      { id: 2, text: "b) F", correct: false },
      { id: 3, text: "c) Depende de q", correct: false },
      { id: 4, text: "d) Indeterminado", correct: false },
    ],
  },
{
    question: "Qual proposição expressa o princípio da identidade??",
    answers: [
      { id: 1, text: "a) Uma coisa é aquilo que é.", correct: true },
      { id: 2, text: "b) Uma coisa não pode ser e não ser ao mesmo tempo.", correct: false },
      { id: 3, text: "c) Uma coisa só pode ser verdadeira ou falsa, não há meio-termo.", correct: false },
      { id: 4, text: "d) Se chover, então molha o chão.", correct: false },
    ],
  },
{
    question: "Qual proposição representa o princípio da não-contradição??",
    answers: [
      { id: 1, text: "a) Ou João está na sala, ou não está", correct: true },
      { id: 2, text: "b) João não pode estar na sala e não estar ao mesmo tempo.", correct: false },
      { id: 3, text: "c) João é João.", correct: false },
      { id: 4, text: "d) Se Maria estuda, então aprende.", correct: false },
    ],
  },
{
    question: "Qual proposição representa o princípio do terceiro excluído??",
    answers: [
      { id: 1, text: "a) Se Pedro corre, então ele se cansa.", correct: true },
      { id: 2, text: "b) Pedro não pode estar correndo e parado ao mesmo tempo.", correct: false },
      { id: 3, text: "c) Pedro é Pedro.", correct: false },
      { id: 4, text: "d) Ou Pedro está correndo, ou não está.", correct: false },
    ],
  },
{
    question: " Se eu digo: (Uma mesa não pode ser de madeira e não ser de madeira ao mesmo tempo e do mesmo jeito), estou aplicando:?",
    answers: [
      { id: 1, text: "a) Princípio da Identidade", correct: true },
      { id: 2, text: "b) Princípio da Não-Contradição", correct: false },
      { id: 3, text: "c) Princípio do Terceiro Excluído", correct: false },
      { id: 4, text: "Shri d) Nenhum princípio lógico", correct: false },
    ],
  },
{
    question: "Quando afirmo: (Ou Maria é professora, ou não é. Não há terceira possibilidade), estou aplicando:?",
    answers: [
      { id: 1, text: "a) Princípio da Identidade", correct: true },
      { id: 2, text: "b) Princípio da Não-Contradição", correct: false },
      { id: 3, text: "c) Princípio do Terceiro Excluído", correct: false },
      { id: 4, text: "d) Todos os princípios ao mesmo tempo", correct: false },
    ],
  },
{
    question: "Qual é o menor país do mundo mundo?",
    answers: [
      { id: 1, text: "Vaticano", correct: true },
      { id: 2, text: "Butão", correct: false },
      { id: 3, text: "Nepal", correct: false },
      { id: 4, text: "Shri Lanka", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.innerHTML = "Próxima";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  let questionNo = currentQuestionIndex + 1;
  questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    answerButtons.appendChild(button);

    button.dataset.id = answer.id;

    button.addEventListener("click", selectAnswer);
  });
}

function resetState() {
  nextButton.style.display = "none";
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  answers = questions[currentQuestionIndex].answers;
  const correctAnswer = answers.filter((answer) => answer.correct == true)[0];
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.id == correctAnswer.id;
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
  }
  Array.from(answerButtons.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  resetState();
  questionElement.innerHTML = `Você acertou ${score} de ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
}

function handleNextButton() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length) {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
