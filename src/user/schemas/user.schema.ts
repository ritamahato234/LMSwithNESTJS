import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { Role } from '../user.types';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({required: true})
  fName: string;
  @Prop({required: true})
  lName: string;
  @Prop({unique:true})
  email: string;
  @Prop()
  password: string;
    @Prop({default:Role.User})
  role: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
