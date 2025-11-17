function flip()
{
 var flip = Math.ceil(Math.random() *2);  
  if (flip == 2) /*if sum is 7 or 11 */
{
    document.getElementById("results").innerHTML = "Tails you LOSE!";
}
    else if (flip == 1)
    {
        document.getElementById("results").innerHTML = "Heads you WIN!";

    } 
}