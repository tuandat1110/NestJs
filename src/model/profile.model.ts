/*
id Int @id @default(autoincrement())
  user User @relation(fields: [userId], references: [id])
  userId Int @unique
  bio String?
  avatar String?
*/

export class Profile {
    userId: number;
    bio?: string;
    avatar?: string;

    constructor({userId, bio, avatar}: Profile) {
        this.userId = userId;
        if(bio != null) this.bio = bio;
        if(avatar != null) this.avatar = avatar;
    }
};