import { useLocation } from 'react-router-dom';

function NotFound() {
  const location = useLocation();
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <p>The route <strong>{location.pathname}</strong> does not exist.</p>
    </div>
  );
}
export default NotFound;