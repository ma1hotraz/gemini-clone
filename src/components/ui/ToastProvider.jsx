import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ToastProvider = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop
      closeOnClick
      pauseOnHover
      draggable
      pauseOnFocusLoss
      theme="light"
      toastClassName="dark:bg-gray-800 dark:text-white"
      bodyClassName="dark:text-white"
    />
  );
};

export default ToastProvider;
