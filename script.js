const moodData = {
  happy: {
    color: "#FFF9C4",
    quote: "Keep smiling, it makes people wonder what you're up to."
  },
  sad: {
    color: "#B3E5FC",
    quote: "It's okay to feel not okay."
  },
  angry: {
    color: "#FFCDD2",
    quote: "Take a deep breath and let it go."
  },
  tired: {
    color: "#E0E0E0",
    quote: "Rest if you must, but don’t quit."
  },
  excited: {
    color: "#E1BEE7",
    quote: "Let your excitement be louder than your fears."
  }
};

function setMood(mood) {
  if (moodData[mood]) {
    document.body.style.backgroundColor = moodData[mood].color;
    document.getElementById('mood-title').textContent = `You're feeling ${mood.charAt(0).toUpperCase() + mood.slice(1)}!`;

    const quoteEl = document.getElementById('quote-text');

    
    quoteEl.classList.remove('show');

    setTimeout(() => {
    
      quoteEl.textContent = moodData[mood].quote;
      
      quoteEl.classList.add('show');
    }, 200);

    localStorage.setItem("lastMood", mood);
  }
}


window.onload = function () {
  const lastMood = localStorage.getItem("lastMood");
  if (lastMood) {
    setMood(lastMood);
  }
};
