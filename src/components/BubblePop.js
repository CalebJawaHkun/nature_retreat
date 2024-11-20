import { useReducer, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import "components/comstyles/bubblepop.css";
import { useSound } from "./utils/SoundProvider";
import Setting from "./utils/Settings";
import Cross from "./utils/cross";

function Bubble(id, x, size, color, interval) {
  this.id = id;
  this.x = x;
  this.size = size;
  this.color = color;
  this.interval = interval;
}

export default function BubblePop() {
  const [isPaused, togglePause] = useReducer((prev) => !prev, false);
  let {playBubblePop, playClick} = useSound();
  let theBubble = []; // Normal JS variable to manage bubbles

  const getFilteredRand = useCallback((cap) => Math.floor(Math.random() * cap), []);

  const addNewBubble = useCallback(() => {
    if (isPaused) return;

    const interval = getFilteredRand(2000) + 500;

    const newBubble = new Bubble(
      uuidv4(),
      getFilteredRand(900), // Random X-position
      getFilteredRand(71) + 70, // Random size (80px to 150px)
      `hsl(${getFilteredRand(360)}, 80%, 60%)`, // Random color
      interval
    );

    theBubble.push(newBubble); // Add bubble to the JS variable
   

    // Add bubble to the DOM dynamically
    const bubbleWindow = document.querySelector(".bubbleWindow");
    if (bubbleWindow) {
      const bubbleDiv = document.createElement("div");
      bubbleDiv.className = "bubble";
      bubbleDiv.style.backgroundColor = newBubble.color;
      bubbleDiv.style.left = `${newBubble.x}px`;
      bubbleDiv.style.width = `${newBubble.size}px`;
      bubbleDiv.style.height = `${newBubble.size}px`;
      bubbleDiv.style.animationDuration = `${Math.random() * 2 + 6}s`;
      bubbleDiv.id = newBubble.id;

      // Add click event to "pop" the bubble
      bubbleDiv.onclick = () => {
        playBubblePop();
        bubbleDiv.remove(); // Remove from DOM
        theBubble = theBubble.filter((bubble) => bubble.id !== newBubble.id); // Remove from array
      };

      // Append to the bubble window
      bubbleWindow.appendChild(bubbleDiv);

      // Automatically remove the bubble from DOM after animation ends
      setTimeout(() => {
        bubbleDiv.remove();
        theBubble = theBubble.filter((bubble) => bubble.id !== newBubble.id); // Remove from array
      }, interval + 4000); // Adjust delay as needed
    }
  }, [getFilteredRand, isPaused]);

  useEffect(() => {
    if (isPaused) return;

    // Periodically add new bubbles
    const bubbleInterval = setInterval(() => {
      addNewBubble();
    }, 1000);

    return () => clearInterval(bubbleInterval);
  }, [addNewBubble, isPaused]);

  return (
    <div className="bubblepopwrap">
      <Setting/>
      
      <h2> Relax and Pop The bubbles as it comes~ </h2>
      <div className="bubbleHold">
        <Cross/>
        <div className="bubbleWindow"></div>
      </div>
      <button onClick={() => {playClick(); togglePause()}}>{isPaused ? "Resume" : "Pause"}</button>
    </div>
  );
}
