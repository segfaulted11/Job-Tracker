# 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

## getElementById() -> Selects one element by its unique id. it returns a single element.
## getElementsByClassName() -> Selects all elements with a specific class name. it returns a live HTMLCollection.
## querySelector() -> Selects the first element that matches a CSS selector. it returns first matching element.
## querySelectorAll() -> Selects all elements that match a CSS selector. it returns a static NodeList.

# 2. How do you create and insert a new element into the DOM?

## Using document.createElement() and appendChild(), it takes only one argument or apend(), it takes mutiple argument and its the modern way.

# 3. What is Event Bubbling? And how does it work? 

## Event Bubbling is when an event starts from the target element and then propagates upward through its parent elements in the DOM hierarchy. heres how it works - If you click a button inside a div: The click event first runs on the button, then it bubbles up to the div, then to body → html → document

# 4. What is Event Delegation in JavaScript? Why is it useful?

## Event Delegation is a technique where you attach a single event listener to a parent element to handle events for its child elements. Why it’s useful: it Improves performance (fewer event listeners) ,it Works for dynamically added elements, and it makes code more Cleaner and maintainable.

# 5. Difference between preventDefault() and stopPropagation()?

## preventDefault()	-> Stops the browser’s default behavior (e.g., prevents form submission or link navigation). 
## stopPropagation() -> Stops the event from bubbling up (or capturing down) the DOM tree.