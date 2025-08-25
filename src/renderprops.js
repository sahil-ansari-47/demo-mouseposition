import { useState, useEffect } from "react";

const MousePosition = ({ render }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (event) => {
    setMousePosition({ x: event.clientX, y: event.clientY });
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return render(mousePosition);
};

const PanelMouseLogger = () => {
  return (
    <MousePosition
      render={(mousePosition) => (
        <div
          style={{
            position: "relative",
            backgroundColor: "#fff",
            padding: "10px",
            borderTop: "1px solid #ccc",
            zIndex: 1000,
          }}
        >
          <p>Mouse Position:</p>
          <p>
            X: {mousePosition.x}, Y: {mousePosition.y}
          </p>
        </div>
      )}
    />
  );
};

const PointMouseLogger = () => {
  return (
    <MousePosition
      render={(mousePosition) => (
        <div
          style={{
            position: "absolute",
            top: mousePosition.y + 10,
            left: mousePosition.x + 10,
            backgroundColor: "#fff",
            padding: "5px",
            border: "1px solid #ccc",
            zIndex: 1000,
          }}
        >
          <p>
            {mousePosition.x}, {mousePosition.y}
          </p>
        </div>
      )}
    />
  );
};

const RenderProps = () => {
  return (
    <div>
      <h1>Mouse Position Logger</h1>
      <PanelMouseLogger />
      <p>Move your mouse around to see the coordinates.</p>
      <PointMouseLogger />
    </div>
  );
};

export default RenderProps;
