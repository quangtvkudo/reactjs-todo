import { useState } from "react";

export default function Sculpture({ sculpture, index, total }) {
  const [isExpanded, setIsExpanded] = useState(false);

  function handleShowDetails() {
    setIsExpanded(!isExpanded);
  }

  return (
    <>
      <h2>
        <i>{sculpture.name}</i> by {sculpture.artist}
      </h2>
      <h3>
        ({index + 1} of {total})
      </h3>

      <div>
        <button onClick={handleShowDetails}>
          {isExpanded ? "Hide details" : "Show details"}
        </button>
        {isExpanded ? <p>{sculpture.description}</p> : null}
        <br />
        <br />
        <img src={sculpture.url} />
      </div>
    </>
  );
}
