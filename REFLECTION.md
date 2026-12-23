# Reflection

> Draft: review and personalize this before submission.

## 1. What was the most difficult bug you encountered, and how did you solve it?

For me the difficult part was loading and error handling. When the weather API failed, the loading text was not going away. I first learned how to make the shimmer with CSS using a gradient and keyframes. I then made the same type of loading card for events.

I changed the functions to use async and await with try-catch. I added a retry button, and I also added an empty state when the list has no events.

## 2. Did you use AI?

Yes, I used ChatGPT. My first prompt was: "Can you teach me how to put loading screen, i wanna put shimmer effects." I asked to learn step by step because I wanted to understand it.

I wrote the first loading widgets and the CSS, and ChatGPT reviewed my code. Later I asked it to finish the assignment and give me a ZIP. I found that the code it gave me was too complicated, so I asked it to rewrite the app in a simpler way using my original structure and functions.

I used the AI code because it helped me understand the difference between Flutter widgets and HTML elements and showed me a way to connect the UI to the async request. The final version also includes AI-assisted RSVP fixes, favourite events, responsive design, accessibility and security. I need to review and practise the code and verify it in the browser before presenting.

## 3. What is one part of your code you still feel shaky about?

I want to learn more about the DOM and accessibility. I understand event listeners and localStorage better now, but I still need to practise screen-reader testing and handling errors when data changes. If I had more time, I would connect the RSVP form to a real backend so the spots and RSVPs are shared between users.
