function handleLogin(reqBody) {
  const { email, password } = reqBody;

  if (!email || !password) {
    return { error: "Missing fields" };
  }

  const user = {
    id: 1,
    email,
    role: "user",
    active: true
  };

  delete user.active; // hide internal data

  return user;
}

console.log(
  handleLogin({ email: "user@mail.com", password: "123456" })
);
