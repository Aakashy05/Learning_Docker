function App() {
  return (
    <div>
      <h1>Hello Docker is Awesome!!!!!!!</h1>
      <p>My React application is running inside a Docker container.</p>
    </div>
  );
}

export default App;


//docker run -p 5173:5173 -v "$(pwd):/app" react-docker
