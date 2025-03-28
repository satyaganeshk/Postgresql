import  pool from "./db"; 
 
 
 export const createUsersTable = async () => {
    const query = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `;
  
    try {
      await pool.query(query);
      console.log("Users table is ready");
    } catch (error) {
      console.error("Error creating users table:", error);
    }
  };
  