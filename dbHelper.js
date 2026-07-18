import mysql from 'mysql2/promise';

const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root123',
    database: 'etl_testing',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

async function create_user(user_id, user_name, email) {
    const query = `INSERT INTO source_users (user_id, user_name, email) VALUES (?, ?, ?)`;
    const [result] = await connection.execute(query, [user_id, user_name, email]);
    console.log(`Inserted data: ${result.insertId}`)
} 

async function get_source_users() {
    const query = "SELECT * FROM source_users";
    const [rows] = await connection.execute(query);
    return rows;
}

export {
    create_user,
    get_source_users
};



