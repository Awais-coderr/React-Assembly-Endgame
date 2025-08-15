import React from "react";
import { words } from "./words.js";

export function randomWords(){
  const randomIndex = Math.floor(Math.random()* words.length);
  return words[randomIndex];
}

export function renderGameStatus(language){

  const options = [
        `Farewell, ${language}`,
        `Adios, ${language}`,
        `R.I.P., ${language}`,
        `We'll miss you, ${language}`,
        `Oh no, not ${language}!`,
        `${language} bites the dust`,
        `Gone but not forgotten, ${language}`,
        `The end of ${language} as we know it`,
        `Off into the sunset, ${language}`,
        `${language}, it's been real`,
        `${language}, your watch has ended`,
        `${language} has left the building`
    ];

  const languageIndex = Math.floor(Math.random()* language.length);
  return options[languageIndex];
}