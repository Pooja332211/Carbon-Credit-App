import axios from 'axios';

export const api = axios.create({

  baseURL:
    'http://10.221.242.163:8000/api/v1',
});

export const API_BASE_URL =
  "http://10.129.122.163:8000";
  
/* DEBUG LOGS */

api.interceptors.request.use(
  (request) => {

    console.log(
      'API Request:',
      request.method,
      request.url,
      request.data
    );

    return request;
  }
);

api.interceptors.response.use(

  (response) => {

    console.log(
      'API Response:',
      response.data
    );

    return response;
  },

  (error) => {

    console.log(
      'API Response Error:',
      error.message
    );

    return Promise.reject(error);
  }
);