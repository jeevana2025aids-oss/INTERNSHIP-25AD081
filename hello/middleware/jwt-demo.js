import jwt from 'jsonwebtoken';
import { configDotenv } from 'dotenv';
configDotenv();
const user={
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com"
};
async function createUser() {
    const token=jwt.sign(
        {
        name: user.name,
        age: user.age,
        email: user.email
    }, 
    process.env.JWT_SECRET,
    {
         expiresIn: '1h'
         });
    console.log(token);
}
createUser();