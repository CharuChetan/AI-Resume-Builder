/**
 * Simple service to demonstrate integration 
 * and console output patterns.
 */
export const sayHello = (name = "World") => {
  const message = `Hello, ${name}! Welcome to AI Resume Builder.`;
  console.log(message);
  return message;
};
