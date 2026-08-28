import type{Request,Response} from 'express';
import {authService }from '../services/auth.service.js';
import JWT from '../utils/jwt.js';

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax' as const,
    maxAge: 7 * 24 * 60 * 60 * 1000,
};

const setSessionCookie = (res: Response, userId: string) => {
    res.cookie('eventpulse_session', JWT.generateToken(userId), cookieOptions);
};

const validEmail = (email: unknown): email is string =>
    typeof email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

const validPassword = (password: unknown): password is string =>
    typeof password === 'string' && password.length >= 8 &&
    /[A-Z]/.test(password) && /[a-z]/.test(password) &&
    /\d/.test(password);
class authController{
    async register(req:Request,res:Response){
        try{
           const{
            name,
            email,
            password,
            organizationName
           }=req.body;
              if(typeof name !== 'string' || typeof organizationName !== 'string' ||
                  !name.trim() || !organizationName.trim() || !validEmail(email))
            {
                return res.status(400).json({error:"All fields are required"});
            }
            if(!validPassword(password)){
                return res.status(400).json({error:"Password must be at least 8 characters and include uppercase, lowercase, and a number"});
            }
            const result=await new authService().register({
                name,
                email,
                password,
                organizationName
            });
            setSessionCookie(res, result.user.id);
            return res.status(201).json(result);
        }catch(error:any){
            res.status(400).json({error:error.message});
        }   

};
async login(req:Request,res:Response){
        try{
            const{
                email,
                password
            }=req.body;
            if(!validEmail(email) || typeof password !== 'string' || !password){
                return res.status(400).json({error:"Email and password are required"});
            };
            const result=await new authService().login({
                email,
                password
            });
            setSessionCookie(res, result.user.id);
            return res.status(200).json(result);
        }
        catch(error:any){
            res.status(400).json({error:error.message});
        }
            };
            async me(req:Request,res:Response){
                try{
                    const userId=(req as any).userId as string | undefined;
                    if(!userId){
                        return res.status(401).json({error:"Unauthorized"});
                    }
                    const user =await new authService().getUser(userId);
                    return res.status(200).json(user);
                }
                catch(error:any){
                                        res.status(401).json({error:"Unauthorized"});
                }
            }

                        logout(_req: Request, res: Response) {
                            res.clearCookie('eventpulse_session', cookieOptions);
                            return res.status(204).send();
                        }

}
export default new authController();