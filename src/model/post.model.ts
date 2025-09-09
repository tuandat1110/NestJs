/*
model Post {
  id Int @id @default(autoincrement())
  title String
  content String?
  user User @relation(fields: [userId], references: [id])
  userId Int 
}
*/
export class Posts {
    title: string;
    content?: string;
    userId?: number;
}