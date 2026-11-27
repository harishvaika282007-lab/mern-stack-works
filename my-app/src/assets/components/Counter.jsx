import { useEffect } from "react";

function Counter() {
  // cleanup, JSON, class components, lifecycle like mounting, updating, unmounting forms

  useEffect(() => {
    console.log("Hi from useEffect");

    const timer = setInterval(() => {
      console.log("HELLO Students");
    }, 1000);

    // cleanup
    return () => {
      clearInterval(timer);
      console.log("Timer stopped");
    };
  }, []);

  return (
    <>x
      <h1>Timer console</h1>
      <h1>Check console</h1>
      <p>clock stopped</p>
    </>
  );
}

export default Counter;