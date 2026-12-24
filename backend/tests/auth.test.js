
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import app from '../src/app.js';
import User from '../src/models/user.model.js';

let mongo;
const password = 'TestPassword123!';

const login = (username, pass = password) =>
    request(app).post('/api/auth/login').send({ username, password: pass });

beforeAll(async () => {
    process.env.JWT_SECRET = 'test-secret';
    mongo = await MongoMemoryServer.create();
    await mongoose.connect(mongo.getUri());
    await User.create({ username: 'boss', password, role: 'superadmin' });
    await User.create({ username: 'helper', password, role: 'admin' });
}, 120000);

afterAll(async () => {
    await mongoose.disconnect();
    await mongo.stop();
});

describe('login and permissions', () => {
    it('rejects a wrong password', async () => {
        const res = await login('boss', 'wrong-password');
        expect(res.status).toBe(401);
    });

    it('blocks visitors with no token', async () => {
        const res = await request(app).get('/api/admins');
        expect(res.status).toBe(401);
    });

    it('blocks a normal admin from managing admins', async () => {
        const { body } = await login('helper');
        const res = await request(app)
            .get('/api/admins')
            .set('Authorization', `Bearer ${body.token}`);
        expect(res.status).toBe(403);
    });

    it('allows the superadmin', async () => {
        const { body } = await login('boss');
        const res = await request(app)
            .get('/api/admins')
            .set('Authorization', `Bearer ${body.token}`);
        expect(res.status).toBe(200);
    });
});