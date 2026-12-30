const signUpService = async (displayName, email, password) => {
  const response = await fetch('http://localhost:3000/api/v1/auth/sign-up', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      displayName,
      email,
      password,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || `Sign up failed (${response.status}).`);
  }

  return data;
};

export default signUpService;
