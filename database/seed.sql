INSERT INTO profiles (name, email, professional_title, bio)
VALUES
    ('Alikhan Nurlan', 'alikhan.nurlan@example.com', 'Backend Developer', 'Builds REST APIs and works with PostgreSQL.'),
    ('Amina Kassym', 'amina.kassym@example.com', 'Frontend Developer', 'Focuses on responsive interfaces and modern web UI.'),
    ('Dias Serik', 'dias.serik@example.com', 'Data Analyst', 'Transforms raw datasets into clear business insights.')
ON CONFLICT (email) DO NOTHING;