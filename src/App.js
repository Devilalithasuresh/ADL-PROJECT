import React, { useEffect, useState } from "react";
import LoginPage from "./Components/LoginPage/LoginPage";
import { supabase } from "./supabase";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get existing session
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
    });

    // Listen for login/logout
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      {user ? (
        <>
          <h2>Welcome {user.email} 🎉</h2>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <LoginPage />
      )}
    </div>
  );
};

export default App;