import bcrypt from 'bcrypt';
import prisma from '../config/prisma.config.js';
interface registerData{
    name:string;
    email:string;
    password:string;
    organizationName:string;
}
interface loginData{
    email:string;
    password:string;
}
export class authService {
    async register(data:registerData){
        const {
            name,
            email,
            password,
            organizationName
                }=data;
                const normalizedEmail = email.trim().toLowerCase();
                const normalizedName = name.trim();
                const normalizedOrganizationName = organizationName.trim();
                if (!normalizedName || !normalizedOrganizationName || !normalizedEmail) {
                    throw new Error("All fields are required");
                }
     const existingUser = await prisma.user.findUnique({
                where: { email: normalizedEmail },
      });
      if (existingUser) {
        throw new Error("User already exists");
      }
            const hashedPassword = await bcrypt.hash(password, 12);
            const slugBase = normalizedOrganizationName.toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-+|-+$/g, '') || 'organization';
            let slug = slugBase;
            let suffix = 1;
            while (await prisma.organization.findUnique({ where: { slug } })) {
                slug = `${slugBase}-${suffix++}`;
            }
      const user = await prisma.user.create({
        data: {
                    name: normalizedName,
                    email: normalizedEmail,
          password: hashedPassword,
          organization:{
            create: {
              name: normalizedOrganizationName,
              slug,
              email: normalizedEmail,
            },
          },
        },
        include: {
            organization: true,
        },
    });
    return {
        user:{
            id:user.id,
            name:user.name,
            email:user.email,
        },
        organization:user.organization,
    };
    };
    async login(data:loginData){
        const email: string = data.email.trim().toLowerCase();
        const { password } = data;
        const user = await prisma.user.findUnique({
            where: { email },
            include: {organization:true},
        });
        if (!user) {
            throw new Error("Invalid email or password");
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
        },
        organization:user.organization,
    };};
    async getUser(userId:string){
        const user = await prisma.user.findUnique({
            where: { id: userId },
         select:{
            id:true,
            name:true,
            email:true, 
            organization:true,
         }
        });
        if (!user) {
            throw new Error("User not found");
        }
        return user;
    }}