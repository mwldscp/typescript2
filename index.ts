type User = {
  id: number;
  name: string;
  age: number;
  email: string;
  isAdmin: boolean;
};

type UserPreview = Pick<User, "id" | "name">;

const userPreview: UserPreview = {
  id: 1,
  name: "Alex",
};
// console.log(userPreview)

type UserProfile = Pick<User, "name" | "age" | "email">;
const userProfiles: UserProfile[] = [
  { name: "Alex", age: 18, email: "email" },
  { name: "Max", age: 27, email: "email_1" },
  { name: "Lewis", age: 40, email: "email_2" },
];
// console.log(userProfiles)

type PublicUser = Omit<User, 'email'>;
const publicUser: PublicUser = {
    id: 1,
    name: 'Bob',
    age: 25,
    isAdmin: false
};
console.log(publicUser)