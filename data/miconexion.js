import {createPool} from 'mysql2/promise';

import {
    midb_host,
    midb_user,
    midb_password,
    midb_database
} from '../src/config.js';

export const pool = createPool({
    host: midb_host,
    user: midb_user,
    password: midb_password,
    database: midb_database
});

