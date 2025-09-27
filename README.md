 - What is JSX, and why is it used?
 Ans : JSX (JavaScript XML) is a syntax extension for JavaScript that allows developers to write HTML-like code directly inside JavaScript. It makes building user interfaces in React easier and more intuitive because the component structure closely resembles the final UI. It is mainly used because it improves readability, makes code more organized, and helps developers visualize the structure of their UI directly within the component logic.

 - What is the difference between State and Props?
 Ans : State and props are both used to manage data in React, but they serve different purposes. Props are short for properties and are used to pass data from a parent component to a child component. They are read-only, meaning a child component cannot modify the props it receives. State, on the other hand, is managed within a component and can change over time. Unlike props, state is mutable and typically used to store data that changes dynamically, such as user input or UI updates.

 - What is the useState hook, and how does it work?
 Ans : The useState hook is a special function in React that allows functional components to have state. It returns an array containing two values: the current state value and a function to update that state. When the update function is called, React re-renders the component with the new state value, ensuring the UI always reflects the latest data.

 - How can you share state between components in React?
 Ans : State can be shared between components in several ways. The simplest approach is lifting state up, where the state is moved to the nearest common parent, and the data is passed down as props to child components. Another way is prop drilling, where state is directly passed to child as a prop.

 - How is event handling done in React?
 Ans : Event handling in React is similar to handling events in HTML but with a few key differences. In React, event names use camelCase instead of lowercase, for example, onClick instead of onclick. Instead of passing a string of code, you pass a function that will be executed when the event is triggered.
