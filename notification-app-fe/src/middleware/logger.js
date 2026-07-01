import axios from 'axios';

const LOG_API = 'http://4.224.186.213/evaluation-service/logs';

export const loggerMiddleware = (store) => (next) => async (action) => {
  console.group(`Action: ${action.type}`);
  console.info('Payload:', action.payload);
  console.info('State before:', store.getState());

  const result = next(action);

  console.info('State after:', store.getState());
  console.groupEnd();

  // Send log to AffordMed API
  try {
    await axios.post(LOG_API, {
      stack: 'frontend',         
      level: 'info',              
      package: 'ui',             
      message: `Action ${action.type} executed`,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Failed to send log:', error);
  }

  return result;
};
