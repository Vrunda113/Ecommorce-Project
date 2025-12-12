import axios from 'axios'
import { useState, useContext, createContext, useEffect } from 'react'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState({
    user: null,
    token: "",
  })

    axios.defaults.headers.common["Authorization"]=auth.token;
    //axios.defaults.headers.common["Authorization"] = `Bearer ${auth.token}`;

useEffect(() => {
  if (auth?.token) {
    axios.defaults.headers.common["Authorization"] = auth.token;
    localStorage.setItem("auth", JSON.stringify(auth));
  } else {
    delete axios.defaults.headers.common["Authorization"];
    localStorage.removeItem("auth");
  }
}, [auth]);

  useEffect(()=>{
    const data=localStorage.getItem('auth')
    if(data){
      setAuth({...auth,
        user:JSON.parse(data).user,
        token:JSON.parse(data).token
      })
    }
  },[])
  return (
    <AuthContext.Provider value={[auth, setAuth]}>
      {children}
    </AuthContext.Provider>
  )
}

const useAuth = () => useContext(AuthContext)

export { useAuth, AuthProvider }
