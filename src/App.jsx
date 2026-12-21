function App() {
  return(
    <div>
      <h1>Hello World!</h1>

      <input
        type="text"
        placeholder="Enter message"
      />

      <button>Add</button>
      <button>Show</button>

      <textarea
        rows="5"
        placeholder="Messages will appear here."
      />
    </div>
  );
}

export default App;