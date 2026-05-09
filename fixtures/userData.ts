export const userData = {
  validUser: {
    name: 'João Silva',
    email: 'joao.silva@example.com',
    password: 'password123',
  },
  newUser: {
    name: 'Test User',
    email: `test.user.${Date.now()}@example.com`,
    password: 'Test@123',
  },
  invalidUser: {
    email: '',
    password: 'wrongpassword',
  },
};
