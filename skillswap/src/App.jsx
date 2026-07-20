import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import socket from "./services/socket";

function App() {

  useEffect(() => {

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);

      const user = JSON.parse(localStorage.getItem("user"));

      if (user?._id) {
        socket.emit("joinRoom", user._id);
      }
    });

    socket.on("disconnect", () => {
      console.log("❌ Disconnected");
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
    };

  }, []);

  return <AppRoutes />;
}

export default App;