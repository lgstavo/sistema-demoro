import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx'
import { useContext } from 'react'

const PrivateRoute = ({ children, role }) => {
  
  const { user } = useContext(AuthContext);
  
  if(!user){
    return <Navigate to="/login" replace />;
  }
  else if(!role.includes(user.role)){
    return user.role === 'admin' ? <Navigate to="/admin" replace /> : <Navigate to="/morador" replace /> ;
  }
  
  return children;

};

export default PrivateRoute;