import "../index.css";
import Header from "./Header";
import Main from "./Main";
import Loader from "./Loader";
import Error from "./Error";
import StartScreen from "../StartScreen";
import { useEffect, useReducer } from "react";
import Question from "./Question";
import NextQuestion from "./NextQuestion";
import Progress from "./Progress";
import FinishScreen from "./FinishScreen";
import Footer from "./Footer";
import Timer from "./Timer";

const SEC_QUES = 50;
const initialState = {
  questions: [],

  //'loading','error', 'ready' , 'active' , 'finished'
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highScore: 0,
  secondRemaning: null,
};
function reducer(state, action) {
  switch (action.type) {
    case "dataRecieved":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };
    case "dataFailed":
      return {
        ...state,
        status: "error",
      };
    case "start":
      return {
        ...state,
        status: "active",
        secondRemaning: state.questions.length * SEC_QUES,
      };
    case "newAnswer":
      //to know which question we read now.
      //at() => return the value of this index
      const question = state.questions.at(state.index);
      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    case "nextQuestion":
      return {
        ...state,
        index: state.index + 1,
        answer: null,
      };
    case "finish":
      return {
        ...state,
        status: "finished",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };
    case "restart":
      return {
        ...initialState,
        questions: state.questions,
        status: "ready",
      };
    case "tick":
      return {
        ...state,
        secondRemaning: state.secondRemaning - 1,
        status: state.secondRemaning === 0 ? "finished" : state.status,
      };
    default:
      throw new Error("Action Unknown");
  }
}
function App() {
  const [
    { questions, status, index, points, answer, highScore, secondRemaning },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numQuestions = questions.length;
  const totalPoints = questions.reduce(
    (sum, question) => sum + question.points,
    0,
  );
  useEffect(() => {
    fetch("http://localhost:9000/questions")
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataRecieved", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, []);
  return (
    <>
      <div className="app">
        <Header />
        <Main>
          {status === "loading" && <Loader />}
          {status === "error" && <Error />}
          {status === "ready" && (
            <StartScreen length={numQuestions} dispatch={dispatch} />
          )}
          {status === "active" && (
            <>
              <Progress
                numQuestions={numQuestions}
                index={index}
                points={points}
                totalPoints={totalPoints}
                answer={answer}
              />
              <Question
                dispatch={dispatch}
                answer={answer}
                question={questions[index]}
              />
              <Footer>
                <Timer dispatch={dispatch} secondRemaning={secondRemaning} />
                <NextQuestion
                  dispatch={dispatch}
                  answer={answer}
                  index={index}
                  numQuestions={numQuestions}
                />
              </Footer>
            </>
          )}
          {status === "finished" && (
            <FinishScreen
              points={points}
              totalPoints={totalPoints}
              highScore={highScore}
              dispatch={dispatch}
            />
          )}
        </Main>
      </div>
    </>
  );
}

export default App;

// const initialState = {
//   questions: [],

//   //'loading', 'error', 'ready', 'active', 'finished'
//   status: "loading",
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "dataReceived":
//       return {
//         ...state,
//         questions: action.payload,
//         status: "ready",
//       };
//     case "dataFailed":
//       return {
//         ...state,
//         status: "error",
//       };
//     default:
//       throw new Error("Action unkonwn");
//   }
// }
// const [state, dispatch] = useReducer(reducer, initialState);
// useEffect(() => {
//   fetch("http://localhost:9000/questions")
//   .then((res) => res.json())
//   .then((data) => dispatch({ type: "dataReceived", payload: data }))
//   .catch((err) => dispatch({ type: "dataFailed" }));
// }, []);
