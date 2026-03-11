/**get all my variables */
const user_input = document.getElementById("sentence");
const output =document.getElementById("words");
const word_ammount = document.getElementById("sent-count");

/** get my button then say what must happen when user clicks it
 * 
 * first i need to count the words and display then in the textbox
 */

document.getElementById("Execute").addEventListener("click",function(){

let counter =0;

const input =user_input.value.trim().split(" ");/**taking the user input and removing extra spaces then separating each word using the space between them*/

for(let i =0 ; i<input.length; i++)/**sets the range for where the sentence starts till where it ends */
    {

if (input[i]!= " ")/**so if theres a space it shouold ignore it and not count it */
    {
counter += 1;/**increases the number from 0 for each word that has been counted */
    }
    }

    word_ammount.value = counter;/**the number of words displays in the textbox using its id */
    output.innerHTML = input.map(inputt =>"<u>" +inputt + "</u>" ).join(" ");/** output is the space where the words should be displayed (the id) map takes each word underlines it then join takes each individual word and adds them togehter , next to each other  */



})