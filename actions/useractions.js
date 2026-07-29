"use server"
import Razorpay from "razorpay"
import Payment from "@/app/models/Payment"
import connectDB from "@/db/connectDb"
import User from "@/app/models/User"





export const initiate = async (amount, to_username, paymentform) => {
    await connectDB();
    var instance = new Razorpay({ key_id: process.env.KEY_ID, key_secret: process.env.KEY_SECRET })

    // instance.orders.create({
    //     amount: 50000,
    //     currency: "INR",
    //     receipt: "receipt#1",
    //     notes: {
    //         key1: "value3",
    //         key2: "value2"
    //     }
    // })
    let options = {
        amount :Number.parseInt(amount),
        currency : "INR"
    }
    let x = await instance.orders.create(options);

    await Payment.create({oid:x.id , amount:amount , to_user:to_username,name:paymentform.name , message : paymentform.message})

    return x;
}

export const fetchuser = async (email) => {
    await connectDB();
    const user = await User.findOne({ email });
    return user;
}

export const updateProfile = async (data, email) => {
    await connectDB();
    await User.findOneAndUpdate({ email }, data);
    return { success: true };
}