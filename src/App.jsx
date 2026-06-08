import { useRef, useEffect, useState } from "react";

function App() {
  const inputRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const noteRef = useRef("");
  const renderCountRef = useRef(0);

  const [note, setNote] = useState("");

  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const [visibleRefCount, setVisibleRefCount] = useState(0);

  renderCountRef.current += 1;

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  function handleFocus() {
    inputRef.current?.focus();
  }

  function handleClearAndFocus() {
    if (inputRef.current) {
      inputRef.current.value = "";
      inputRef.current.focus();
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      nameRef.current?.focus();
      return;
    }

    if (!email.trim()) {
      emailRef.current?.focus();
      return;
    }

    alert("The form has been successfully submitted!");
  }

  function handleNoteChange(e) {
    setNote(e.target.value);
    noteRef.current = e.target.value;
  }

  function updateOnlyRef() {
    noteRef.current = `Ref updated at ${new Date().toLocaleTimeString()}`;

    console.log("Ref value:", noteRef.current);
  }

  function increaseStateCounter() {
    setStateCount((prev) => prev + 1);
  }

  function increaseRefCounter() {
    refCount.current += 1;

    console.log("Ref Counter:", refCount.current);
  }

  function showRefValue() {
    setVisibleRefCount(refCount.current);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>useRef Playground</h1>

      {/* Section 1 */}
      <section
        style={{
          border: "1px solid gray",
          padding: "35px",
          marginTop: "50px",
          marginBottom: "50px",
        }}
      >
        <h2>1. Focus on an Input Field</h2>

        <input
          ref={inputRef}
          type="text"
          placeholder="Enter text"
          style={{
            padding: "7px",
            fontSize: "16px",
            letterSpacing: "1px",
            color: "black",
            backgroundColor: "whitesmoke",
            borderRadius: "4px",
          }}
        />

        <div style={{ marginTop: "10px" }}>
          <button
            type="button"
            onClick={handleFocus}
            style={{
              padding: "3px",
              fontSize: "12px",
              letterSpacing: "1px",
            }}
          >
            Set Focus
          </button>

          <button
            type="button"
            onClick={handleClearAndFocus}
            style={{
              marginLeft: "10px",
              padding: "3px",
              fontSize: "12px",
              letterSpacing: "1px",
            }}
          >
            Clear Input and Focus
          </button>
        </div>
      </section>

      {/* Section 2 */}
      <section
        style={{
          border: "1px solid gray",
          padding: "35px",
          marginTop: "50px",
          marginBottom: "50px",
        }}
      >
        <h2>2. Form Validation with useRef</h2>

        <form onSubmit={handleSubmit}>
          <div>
            <input
              ref={nameRef}
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{
                padding: "7px",
                fontSize: "16px",
                letterSpacing: "1px",
                color: "black",
                backgroundColor: "whitesmoke",
                borderRadius: "4px",
              }}
            />
          </div>

          <div style={{ marginTop: "10px" }}>
            <input
              ref={emailRef}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                padding: "7px",
                fontSize: "16px",
                letterSpacing: "1px",
                color: "black",
                backgroundColor: "whitesmoke",
                borderRadius: "4px",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              marginTop: "10px",
              padding: "3px",
              fontSize: "12px",
              letterSpacing: "2px",
            }}
          >
            Submit
          </button>
        </form>
      </section>

      {/* Section 3 */}
      <section
        style={{
          border: "1px solid gray",
          padding: "35px",
          marginTop: "50px",
          marginBottom: "50px",
        }}
      >
        <h2>3. Storing Values Without Re-render</h2>

        <input
          type="text"
          placeholder="Write something..."
          value={note}
          onChange={handleNoteChange}
          style={{
            padding: "7px",
            fontSize: "16px",
            letterSpacing: "1px",
            color: "black",
            backgroundColor: "whitesmoke",
            borderRadius: "4px",
            margin: "6px",
          }}
        />

        <div>
          <button
            type="button"
            onClick={updateOnlyRef}
            style={{
              margin: "5px",
              marginBottom: "15px",
              padding: "3px",
              fontSize: "12px",
              letterSpacing: "1px",
            }}
          >
            Update Ref Only
          </button>
        </div>

        <p>
          <strong>State Value:</strong> {note}
        </p>

        <p>
          <strong>Render Count:</strong> {renderCountRef.current}
        </p>

        <p>
          <strong>Current Ref Value:</strong> {noteRef.current}
        </p>
      </section>

      {/* Section 4 */}
      <section
        style={{
          border: "1px solid gray",
          padding: "35px",
          marginTop: "50px",
          marginBottom: "50px",
        }}
      >
        <h2>4. Comparison of useRef and State</h2>

        <h3>State Counter</h3>

        <p>
          Value: <strong>{stateCount}</strong>
        </p>

        <button
          type="button"
          onClick={increaseStateCounter}
          style={{
            padding: "4px 8px",
            marginBottom: "20px",
          }}
        >
          Increment State Counter
        </button>

        <hr />

        <h3>Ref Counter</h3>

        <p>
          Visible Ref Value:
          <strong> {visibleRefCount}</strong>
        </p>

        <button
          type="button"
          onClick={increaseRefCounter}
          style={{
            marginRight: "10px",
            padding: "4px 8px",
          }}
        >
          Increment Ref Counter
        </button>

        <button
          type="button"
          onClick={showRefValue}
          style={{
            padding: "4px 8px",
          }}
        >
          Show Ref Value
        </button>

        <p style={{ marginTop: "15px" }}>
          State updates the UI automatically. Ref stores values without
          triggering a re-render.
        </p>
      </section>
    </div>
  );
}

export default App;