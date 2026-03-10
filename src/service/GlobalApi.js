const helloWorld = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data: "Hello World from AI Service" }), 500);
  });
};

export default {
  helloWorld,
};
