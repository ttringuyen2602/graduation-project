import axios from 'axios';

export const appAxios = axios.create({
  timeout: 20_000,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN'
  }
});