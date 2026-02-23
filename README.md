1. What is the difference between

 getElementById,
 
  getElementsByClassName, 

  and querySelector / 

  querySelectorAll?

===============
  My answer
==============


1. GetElementById: This allows you to select any element from the HTML by its ID.

2. GetElementByClassName: This allows you to select all elements from the HTML that have a specific class name.

3. QuerySelector and QuerySelectorAll are two methods that allow you to select elements in HTML using CSS-style selectors. The main difference between them is that QuerySelector grabs the first matching element, while QuerySelectorAll grabs all matching elements.



2. How do you create and insert a new element into the DOM?

===============
  My answer
==============

1. First, create an element using document.createElement, and then insert it into the DOM using appendChild or append.



3. What is Event Bubbling? And how does it work?


===============
  My answer
==============

1. event bubbling is a process where when an event occurs, it first happens on the target element, then gradually moves up to its parent elements step by step, and in this way reaches the main root.



4. What is Event Delegation in JavaScript? Why is it useful?


===============
  My answer
==============

1. Event delegation is when, instead of adding event listeners to many individual small elements, you add a single event listener to their parent.




5. What is the difference between preventDefault() and stopPropagation() methods?

===============
  My answer
==============

1. preventDefault() stops the browser's default action, such as preventing a form submission or stopping a link click from navigating the page.

2. stopPropagation() prevents the event from moving further up or down the DOM tree, so that other event handlers are not triggered.
