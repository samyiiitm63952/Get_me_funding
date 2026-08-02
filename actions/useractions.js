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

// Used by PaymentPage — lookup by username (from URL)
export const fetchuser = async (username) => {
    await connectDB();
    const u = await User.findOne({ username: username });
    if (!u) return null;
    let user = u.toObject({ flattenObjectIds: true })
    return user;
}

// Used by Dashboard — lookup by email (from session)
export const fetchuserByEmail = async (email) => {
    await connectDB();
    const u = await User.findOne({ email: email });
    if (!u) return null;
    let user = u.toObject({ flattenObjectIds: true })
    return user;
}

export const updateProfile = async (data, oldusername) => {
    await connectDB();
    let ndata = Object.fromEntries(data);
    // if the username is being updated, check if username is available
    if(oldusername !== ndata.username){
        let u = await User.findOne({username:ndata.username});
        if(u){
            return {error:"Username already exists"}
        }
    }
    await User.updateOne({email:ndata.email }, ndata);
}

export const fetchpayments = async(username)=>{
    await connectDB();
    //find all payments by decreasign order of amount and flatten object ids
    let p = await Payment.find({to_user:username,done:true}).sort({amount:-1}).lean()
    return p;
}