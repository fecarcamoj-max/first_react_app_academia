import { useEffect, useState } from "react";

function AutoMessage() {
  const [message, setMessage] = useState("Este mensaje desaparecerá en 5 segundos.");

  useEffect(() => {
    const timer = setTimeout(() => {
      setMessage("");
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return message ? <p>{message}</p> : null;
}

export default AutoMessage;
