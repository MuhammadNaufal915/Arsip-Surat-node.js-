import mysql from 'mysql2/promise';

const createDatabase = async () => {
    const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: ''
    });

    try {
        await connection.query('CREATE DATABASE IF NOT EXISTS suratarsip');
        console.log('Database suratarsip created or already exists.');
    } catch (error) {
        console.error('Error creating database:', error);
    } finally {
        await connection.end();
    }
};

createDatabase();
