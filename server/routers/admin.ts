import { z } from 'zod';
import { publicProcedure, router } from '../_core/trpc';
import { 
  getAdminByUsername, 
  updateAdminLastLogin, 
  createRegisteredUser, 
  getAllRegisteredUsers, 
  toggleUserActive,
  createSubscriptionCode,
  getAllSubscriptionCodes,
  getSubscriptionCodeByCode,
  markCodeAsUsed,
  createSubscription,
  getUserSubscription,
  createAuditLog,
  getAuditLogs,
  createAdmin,
} from '../db';
import { 
  hashPassword, 
  verifyPassword, 
  generateTOTPSecret, 
  generateTOTPCode, 
  verifyTOTPCode, 
  generateUserToken, 
  generateSubscriptionCode 
} from '../auth-helpers';

export const adminRouter = router({
  // تسجيل دخول الأدمن
  login: publicProcedure
    .input(z.object({
      username: z.string().min(3),
      password: z.string().min(6),
    }))
    .mutation(async ({ input }) => {
      const admin = await getAdminByUsername(input.username);
      if (!admin) {
        throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
      }
      
      const isValid = await verifyPassword(input.password, admin.passwordHash);
      if (!isValid) {
        throw new Error('اسم المستخدم أو كلمة المرور غير صحيحة');
      }
      
      if (!admin.isActive) {
        throw new Error('حسابك معطل');
      }
      
      // إذا كان التحقق الثنائي مفعل، نطلب الكود
      if (admin.twoFactorEnabled) {
        return {
          requiresTwoFactor: true,
          adminId: admin.id,
          message: 'يرجى إدخال كود التحقق الثنائي',
        };
      }
      
      await updateAdminLastLogin(admin.id);
      return {
        success: true,
        adminId: admin.id,
        username: admin.username,
        email: admin.email,
      };
    }),

  // التحقق من كود التحقق الثنائي
  verifyTwoFactor: publicProcedure
    .input(z.object({
      adminId: z.number(),
      code: z.string().length(6),
    }))
    .mutation(async ({ input }) => {
      const admin = await getAdminByUsername(''); // نحتاج لإصلاح هذا
      if (!admin || !admin.twoFactorSecret) {
        throw new Error('فشل التحقق الثنائي');
      }
      
      const isValid = verifyTOTPCode(admin.twoFactorSecret, input.code);
      if (!isValid) {
        throw new Error('كود التحقق غير صحيح');
      }
      
      await updateAdminLastLogin(admin.id);
      return {
        success: true,
        adminId: admin.id,
      };
    }),

  // إضافة مستخدم جديد
  addUser: publicProcedure
    .input(z.object({
      username: z.string().min(3),
      email: z.string().email(),
      password: z.string().min(6),
    }))
    .mutation(async ({ input }) => {
      const passwordHash = await hashPassword(input.password);
      const userToken = generateUserToken();
      
      await createRegisteredUser({
        username: input.username,
        email: input.email,
        passwordHash,
        userToken,
        isActive: true,
      });
      
      return {
        success: true,
        userToken,
        userLink: `${process.env.VITE_FRONTEND_URL || 'http://localhost:3000'}/user/${userToken}`,
      };
    }),

  // الحصول على جميع المستخدمين
  getUsers: publicProcedure
    .query(async () => {
      const users = await getAllRegisteredUsers();
      return users.map(u => ({
        id: u.id,
        username: u.username,
        email: u.email,
        isActive: u.isActive,
        createdAt: u.createdAt,
        userLink: `${process.env.VITE_FRONTEND_URL || 'http://localhost:3000'}/user/${u.userToken}`,
      }));
    }),

  // تفعيل/تعطيل مستخدم
  toggleUser: publicProcedure
    .input(z.object({
      userId: z.number(),
      isActive: z.boolean(),
    }))
    .mutation(async ({ input }) => {
      await toggleUserActive(input.userId, input.isActive);
      return { success: true };
    }),

  // توليد أكواد اشتراك
  generateCode: publicProcedure
    .input(z.object({
      count: z.number().min(1).max(100),
      durationDays: z.number().default(30),
      trialDays: z.number().default(3),
    }))
    .mutation(async ({ input }) => {
      const codes = [];
      for (let i = 0; i < input.count; i++) {
        const code = generateSubscriptionCode();
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 365); // صلاحية الكود سنة واحدة
        
        await createSubscriptionCode({
          code,
          durationDays: input.durationDays,
          trialDays: input.trialDays,
          isUsed: false,
          expiresAt,
        });
        
        codes.push(code);
      }
      
      return {
        success: true,
        codes,
        count: codes.length,
      };
    }),

  // الحصول على جميع الأكواد
  getCodes: publicProcedure
    .query(async () => {
      const codes = await getAllSubscriptionCodes();
      return codes.map(c => ({
        id: c.id,
        code: c.code,
        isUsed: c.isUsed,
        usedBy: c.usedBy,
        usedAt: c.usedAt,
        createdAt: c.createdAt,
        expiresAt: c.expiresAt,
      }));
    }),

  // استخدام كود اشتراك
  useCode: publicProcedure
    .input(z.object({
      code: z.string(),
      userId: z.number(),
    }))
    .mutation(async ({ input }) => {
      const subscriptionCode = await getSubscriptionCodeByCode(input.code);
      
      if (!subscriptionCode) {
        throw new Error('الكود غير صحيح');
      }
      
      if (subscriptionCode.isUsed) {
        throw new Error('الكود مستخدم بالفعل');
      }
      
      if (subscriptionCode.expiresAt && new Date(subscriptionCode.expiresAt) < new Date()) {
        throw new Error('انتهت صلاحية الكود');
      }
      
      // تحديد تواريخ الاشتراك
      const startDate = new Date();
      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + subscriptionCode.trialDays);
      
      const endDate = new Date(trialEndDate);
      endDate.setDate(endDate.getDate() + subscriptionCode.durationDays);
      
      // إنشاء الاشتراك
      await createSubscription({
        userId: input.userId,
        codeId: subscriptionCode.id,
        startDate,
        trialEndDate,
        endDate,
        isActive: true,
      });
      
      // تحديد الكود كمستخدم
      await markCodeAsUsed(subscriptionCode.id, input.userId);
      
      return {
        success: true,
        message: 'تم تفعيل الاشتراك بنجاح',
        startDate,
        trialEndDate,
        endDate,
      };
    }),

  // الحصول على إحصائيات
  getStats: publicProcedure
    .query(async () => {
      const users = await getAllRegisteredUsers();
      const subscriptions = await getAllSubscriptionCodes();
      const usedCodes = subscriptions.filter(c => c.isUsed).length;
      
      return {
        totalUsers: users.length,
        activeUsers: users.filter(u => u.isActive).length,
        totalCodes: subscriptions.length,
        usedCodes,
        unusedCodes: subscriptions.length - usedCodes,
      };
    }),
});
