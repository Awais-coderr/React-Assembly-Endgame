import React from "react"
import { languages } from "./languages";
import { renderGameStatus,randomWords } from "./utils";
import Confetti from "react-confetti";
import clsx from "clsx";

export function App(){

const [currentWord, setCurrentWord] = React.useState(()=> randomWords());

const alphabets = "abcdefghijklmnopqrstuvwxyz";

const [guessWord, setGuessWords] = React.useState([]);


  // function 

function guessWords(letter){
  setGuessWords(prevLetter=>{
    return !prevLetter.includes(letter) ?
    [...prevLetter,letter]
    : prevLetter
  } )
}

function renderStatus(){
  if(!GameOver && isLastGuessWrong){
    return (renderGameStatus(languages[guessWrongCount-1].name));
  }

  if(!GameOver && rightGuessWords){
    return null;
  }

   if(GameWon){
        return ( 
        <>
        <h2>You win!</h2>
        <p>Well done! 🎉</p>
        </>
                )
    }
    if(GameLost){
        return ( 
        <>
        <h2>You Loose!</h2>
        <p>Better start learning Assembly</p>
        </>
        )
    }
}


function newGame(){
  setCurrentWord(randomWords());
  setGuessWords([])
}

 // conditions

const guessWrongCount = guessWord.filter(letter=>!currentWord.includes(letter)).length;

const GameWon = currentWord.split("").every(letter=> guessWord.includes(letter));

const GameLost = guessWrongCount >= languages.length;

const GameOver = GameWon || GameLost;

const isLastGuess = guessWord[guessWord.length-1];

const isLastGuessWrong = isLastGuess && !currentWord.includes(isLastGuess);

const rightGuessWords = isLastGuess && currentWord.includes(isLastGuess);


const resultClassName = clsx("result",
  {
    won:GameWon,
    lost:GameLost,
    continue:!GameOver && isLastGuessWrong,
    right: !GameOver && rightGuessWords,
  }
) 

// Section Elements Container

const keyBoardElements = alphabets.split("").map((letter,i)=>{
  const isGuess = guessWord.includes(letter);
  const isRight = isGuess && currentWord.includes(letter);
  const isWrong = isGuess && !currentWord.includes(letter);

  const className = clsx({
       right: isRight,
       wrong: isWrong,
       over: GameOver
  })

    return <button
          className={className}
          onClick={()=>{
            guessWords(letter)
          }}
          key={i+1}
          disabled={GameOver}>
          {letter.toUpperCase()}</button>
});


const guessWordElement = currentWord.split("").map((letter,i)=>{
      
    const GameLostResult = GameLost ? GameLost : guessWord.includes(letter);

    const guessClassName = clsx(GameLost && !guessWord.includes(letter) && "missed")

    return <span className={guessClassName}
       key={i+1}>
      {GameLostResult  && letter.toUpperCase()}</span>
});


const languagesElement = languages.map((lang,i)=>{

  const isWrong = guessWrongCount >i;
  const className = clsx("chip", isWrong && "lost")

   return <span
   className={className} 
   key={i+1}
   style={{backgroundColor: lang.backgroundColor,
    color:lang.color
   }}>{lang.name}</span>
});

return (
<main>

<header>
  {GameWon && <Confetti/>}
<h1>Assembly: Endgame</h1>
<p>Guess the word within 8 attempts to keep the programming world safe from Assembly!</p>
</header>

<section className={resultClassName}>
 {renderStatus()}
</section>

<section className="languages">
 {languagesElement}
</section>

<section className="guess">
  {guessWordElement}
  </section>


<section className="keyboard">
  {keyBoardElements}
</section>

 <button className="new-game-btn" onClick={newGame}>New Game</button>

</main>
)}