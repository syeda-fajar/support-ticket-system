const request = require('supertest');
const app = require('./index');

describe('Support Ticket API', () => {
    test('1. creates a ticket with status OPEN', async () => {
        const res = await request(app)
            .post('/tickets')
            .send({
                customerName: 'Sana',
                subject: 'Login issue',
                message: 'Cannot log in'
            });

        expect(res.status).toBe(201);
        expect(res.body.status).toBe('OPEN');
        expect(res.body).toHaveProperty('id');
    });

    test('2. returns 400 with error when subject is missing', async () => {
        const res = await request(app)
            .post('/tickets')
            .send({
                customerName: 'Sana',
                message: 'Cannot log in'
            });

        expect(res.status).toBe(400);
        expect(res.body.error).toBeDefined();
    });

    test('3. filters tickets by status CLOSED', async () => {
        const res = await request(app)
            .get('/tickets?status=CLOSED');

        expect(res.status).toBe(200);
        res.body.forEach((t) => {
            expect(t.status).toBe('CLOSED');
        });
    });

    test('4. returns 404 when patching an unknown ticket id', async () => {
        const res = await request(app)
            .patch('/tickets/99999')
            .send({ status: 'CLOSED' })
            .expect(404);


    });
});