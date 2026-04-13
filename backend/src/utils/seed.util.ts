import { DataSource } from "typeorm";
import { User, UserRole } from "../entities/User";
import * as bcrypt from "bcrypt";

export const seedAdmin = async (dataSource: DataSource) => {
  const userRepository = dataSource.getRepository(User);

  // Check if admin already exists to avoid duplicates
  const adminExists = await userRepository.findOneBy({
    email: "admin@yourdomain.com",
  });

  if (!adminExists) {
    const admin = userRepository.create({
      name: "System Admin",
      email: "admin@yourdomain.com",
      passwordHash: await bcrypt.hash("TemporaryPassword123", 10),
      role: UserRole.ADMIN,
      isLocked: false,
    });

    await userRepository.save(admin);
    console.log("✅ Admin account seeded successfully.");
  } else {
    console.log("ℹ️ Admin account already exists.");
  }
};
