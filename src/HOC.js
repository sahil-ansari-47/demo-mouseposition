import { useState, useEffect } from "react";

const withMousePosition = (WrappedComponent) => {
  return function WithMousePosition(props) {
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

    return <WrappedComponent mousePosition={mousePosition} {...props} />;
  };
};

const PanelMouseLogger = ({ mousePosition }) => {
    if (!mousePosition) return null;

    return (
        <div style={{
            position: 'relative',
            backgroundColor: '#fff',
            padding: '10px',
            borderTop: '1px solid #ccc',
            zIndex: 1000
        }}>
            <p>Mouse Position:</p>
            <p>X: {mousePosition.x}, Y: {mousePosition.y}</p>
        </div>
    );
}
const PointMouseLogger = ({ mousePosition }) => {
    if (!mousePosition) return null;

    return (
        <div style={{
            position: 'absolute',
            top: mousePosition.y + 10,
            left: mousePosition.x + 10,
            backgroundColor: '#fff',
            padding: '5px',
            border: '1px solid #ccc',
            zIndex: 1000
        }}>
          <p>{mousePosition.x},{mousePosition.y}</p>
        </div>
    );
}

const EnhancedPanelMouseLogger = withMousePosition(PanelMouseLogger);
const EnhancedPointMouseLogger = withMousePosition(PointMouseLogger);

const HOC=()=>{
    return (
        <div>
            <h1>Mouse Position Logger</h1>
            <EnhancedPanelMouseLogger />
            <p>Move your mouse around to see the coordinates.</p>
            <EnhancedPointMouseLogger />
        </div>
    );
}

export default HOC;