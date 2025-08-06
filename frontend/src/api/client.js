import axios from 'axios';

const client = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || '',  
  // in dev, VITE_API_BASE is blank so it will hit /api/... on 5173 (with your proxy)
  // in prod, set VITE_API_BASE=https://api.yoursite.com
});

export default client;
