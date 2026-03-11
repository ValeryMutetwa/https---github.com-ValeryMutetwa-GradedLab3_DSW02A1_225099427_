/**get my variables first */
const input=document.getElementById("item");
 /**there should be a list i append to  */
 const list=document.getElementById("list");/**ythis is my ul  */


/**get the button i should use and add a function to it  */
document.getElementById("add").addEventListener("click",function(){

/**create empty list to append to  */
const list_items=document.createElement("li");/**this creates a list item so (li inside the ul) */
list_items.textContent= input.value;/**this takes what has been typed in by the user and adds it into the next bullet */
list.append(list_items);

/**styling each bullet */
if (list.children.length % 2 === 0) { /**so each odd element gets yellow */
    list_items.style.backgroundColor = "white";
  } else {
    list_items.style.backgroundColor = "yellow";
  }


})


/**get my other button and add a function to it  */
document.getElementById("remove").addEventListener("click",function(){

    if(list.lastChild){ /**if its the last bullet theN; */
let counter=0;
        const removedText=list.lastChild.textContent
        list.removeChild(list.lastChild);

         /** increase the counter each time something is removed*/
    counter+=1 ;

    /**show removed text in bold red*/
   

    // show the count in green
removedText.innerHTML ="<span style='color:green'> "+ counter + "</span>";

    }
    /**input.removeChild(list);*/
    
})


