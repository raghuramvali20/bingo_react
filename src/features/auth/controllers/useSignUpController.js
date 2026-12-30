import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import signUpService from '../services/signUpService';

const useSignUpController = () => {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage('');

    try {
      const data = await signUpService(displayName, email, password);
      if (!data.success) {
        setMessage(data.message || 'Unable to create account.');
        return;
      }

      if (data.token) {
        window.localStorage.setItem('token', data.token);
      }
        window.localStorage.setItem("user", JSON.stringify(data.user));
      navigate('/');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to create account.');
    }
  };

  const handleDisplayNameChange = (event) => {
    setDisplayName(event.target.value);
  };

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  return {
    handleSubmit,
    handleDisplayNameChange,
    handleEmailChange,
    handlePasswordChange,
    message,
  };
};

export default useSignUpController;
