import { useState } from "react";
import Button from "./components/Button";
import Alert from "./components/Alert";

const App = () => {
  const [alertVisible, setAlertVisibility] = useState(false);

  return (
    <div>
      {/* Use braces for conditional rendering and render the Alert component */}
      {alertVisible && (
        <Alert color="danger" onClose={() => setAlertVisibility(false)}>
          My Alert
        </Alert>
      )}

      <Button onClick={() => setAlertVisibility(true)}>My Button</Button>
    </div>
  );
};

export default App;