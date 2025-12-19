export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
  username: string;
  // Ajoutez d'autres champs selon vos besoins
}

export interface UsersResponse {
  users: User[];
  total: number;
  skip: number;
  limit: number;
}
