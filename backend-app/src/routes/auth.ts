import Router from 'koa-router';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserModel } from '../models/user.schema';
import { RegisterDto } from '../dtos/RegisterDto';
import { LoginDto } from '../dtos/LoginDto';
import { validateDto } from "../middleware/validateDto";
import { ConflictError, NotFoundError, ValidationError } from '../errors/app-err';
const router = new Router({ prefix: '/auth' });
const SECRET = 'secret123';


router.post('/register', validateDto(RegisterDto), async ctx => {
    const { username, password } = ctx.request.body as RegisterDto;
    const existing = await UserModel.findOne({ email: username });
    if (existing) {
        throw new ConflictError('Користувач з такою електронною поштою вже існує');
    }
    const hash = await bcrypt.hash(password, 10);
    const user = new UserModel({ name: username, email: username, password: hash });
    await user.save();
    ctx.body = { message: 'Зареєстровано' };
    ctx.status = 201;
});


router.post('/login', validateDto(LoginDto), async ctx => {
    const { username, password } = ctx.request.body as LoginDto;
    const user = await UserModel.findOne({ email: username });
    if (!user) {
        throw new NotFoundError('Невірні дані');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password!);
    if (!isPasswordValid) {
        throw new NotFoundError('Невірні дані');
    }

    const token = jwt.sign({ id: user._id }, SECRET, { expiresIn: '1h' });
    ctx.body = { token };
});

export default router;
