const { pool } = require('../config/db');

const ProfileModel = {
    async findAll(titleFilter) {
        if (titleFilter && titleFilter.trim() !== '') {
            const sql = `
                SELECT id, name, email, professional_title, bio, created_at
                FROM profiles
                WHERE professional_title ILIKE $1
                ORDER BY id ASC
            `;
            const { rows } = await pool.query(sql, [`%${titleFilter.trim()}%`]);
            return rows;
        }

        const sql = `
            SELECT id, name, email, professional_title, bio, created_at
            FROM profiles
            ORDER BY id ASC
        `;
        const { rows } = await pool.query(sql);
        return rows;
    },

    async findById(id) {
        const sql = `
            SELECT id, name, email, professional_title, bio, created_at
            FROM profiles
            WHERE id = $1
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows[0] || null;
    },

    async create({ name, email, professional_title, bio }) {
        const sql = `
            INSERT INTO profiles (name, email, professional_title, bio)
            VALUES ($1, $2, $3, $4)
            RETURNING id, name, email, professional_title, bio, created_at
        `;
        const { rows } = await pool.query(sql, [name, email, professional_title, bio ?? null]);
        return rows[0];
    },

    async update(id, { name, email, professional_title, bio }) {
        const sql = `
            UPDATE profiles
            SET name = $1,
                email = $2,
                professional_title = $3,
                bio = $4
            WHERE id = $5
            RETURNING id, name, email, professional_title, bio, created_at
        `;
        const { rows } = await pool.query(sql, [name, email, professional_title, bio ?? null, id]);
        return rows[0] || null;
    },

    async remove(id) {
        const sql = `
            DELETE FROM profiles
            WHERE id = $1
            RETURNING id
        `;
        const { rows } = await pool.query(sql, [id]);
        return rows[0] || null;
    },
};

module.exports = ProfileModel;