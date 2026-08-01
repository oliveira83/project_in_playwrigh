export type User = {
    username: string;
    password: string;
  };
  
  export const users = {
    standard: {
      username: 'standard_user',
      password: 'secret_sauce'
    },
    locked: {
      username: 'locked_out_user',
      password: 'secret_sauce'
    },
    wrong: {
      username: 'wrong_user',
      password: 'wrong_pass'
    },
    empty: {
      username: '',
      password: ''
    }
  }as const satisfies Record<string, User>;

  export type UserRole = keyof typeof users;
  export type UserData = typeof users[keyof typeof users];