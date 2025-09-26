# programming-hero-assignment-7 > Questions & Answers --->

# Question 01 : 
1) What is JSX, and why is it used?

Answer : 
JSX is an abbreviation for JavaScript XML. It is a syntax extension that allows you to write HTML-like tags inside JavaScript code. Although it looks like HTML, it is actually a JavaScript.

It is also used for various other purposes such as:
1. For writing simple UI: Components can be written with HTML-like syntax
2. The power of JavaScript: JavaScript expressions can be used in HTML {}
3. Component structure: React components are easy to understand
Type checking: Better error detection and debugging




# Question 02 : 
2)  What is the difference between State and Props?

Answer : 
The difference between them is shown below—
1. State is the data inside a component that can be changed and updated over time.

2. Props are data sent from external components that a component can only use but not change.

In short, State means its own data and Props means data received from outside.




# Question 03 : 
3) What is the useState hook, and how does it work?

Answer : 
The useState hook in React is used to store data (that can change over time) inside a functional component.

It returns two things—
1. A variable that holds the current value.

2. A function that can be used to update that value.
When the update function is called, React re-renders the component with the new value.

Basically, useState is the ability for a component to remember its own data and update it.



# Question 04 : 
4) How can you share state between components in React?

Answer : 
In React, to share state between multiple components, the state is usually taken to a common parent component. Then, the state is sent from that parent to the child components in the form of props.

In short: first, the state is kept in the parent, then sent down with props, and then everyone can usually use the same data.




# Question 05 : 
5) How is event handling done in React?

Answer : 
The rules for event handling in React are:

1. Event names are written in camelCase – meaning onClick is replaced with onClick.
2. Then you have to pass a Function – but you can't write a string directly.
3. When working with a class component, sometimes you have to bind this.

Example:
function handleClick() {
alert("Button clicked successfully!");
}

<button onClick={handleClick}>Click Me</button>
