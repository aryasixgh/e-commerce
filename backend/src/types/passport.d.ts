// import { User as UserEntity } from "../entities/User";

// declare global {
//   namespace Express {
//     interface User extends UserEntity {}
//     interface Request {
//       user?: User;
//     }
//   }
// }
import { User as UserEntity } from "../entities/User";

export {}; // This forces the file to be treated as a module

declare global {
  namespace Express {
    // We target the existing User interface that Passport/Express uses
    interface User extends UserEntity {}
  }
}
