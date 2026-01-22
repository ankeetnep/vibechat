
import mongoose, { Schema, models
 } from "mongoose";
const userSchema = new Schema({
  gmail: { type: String },
  password: { type: String},
  name:{type: String},
  surname: {type:String},
  dob: {type:String},
  userNumber:{type:String},
  avatar: { type: String, default: ""},
  status:{
    type:String,
    enum:["draft","complete"],
    default: "draft"
  },
  currentStep: { type: Number, default: 1 }
},{timestamps:true})

const User = models.User || mongoose.model("User", userSchema);

export default User;