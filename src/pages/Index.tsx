
import { useNavigate } from 'react-router-dom';
import HomePage from './HomePage';

const Index = () => {
  const navigate = useNavigate();
  
  // This component serves as a redirect to HomePage
  // It's a wrapper to maintain compatibility with existing routes
  return <HomePage />;
};

export default Index;
