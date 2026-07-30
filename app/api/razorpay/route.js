import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/app/models/Payment";
import connectDB from "@/db/connectDb";

export const POST = async(req)=>{
    await connectDB();
    let body = await req.formData()
    body = Object.fromEntries(body)

    //check if razorpayOrderId is present on the server
    let p = await Payment.findOne ({oid : body.razorpay_order_id})
    if(!p){
        return NextResponse.json({success:false,message:"Order Id not found"})
    }

    //verify the payment
    let xx = validatePaymentVerification({"order_id":body.razorpay_order_id, "payment_id":body.razorpay_payment_id,"razorpay_signature": body.razorpay_signature},process.env.KEY_SECRET)

    if(xx){
        const updatedPayment = await Payment.findOneAndUpdate({oid:body.razorpay_order_id},{done:true},{new:true})
        return NextResponse.redirect(`http://localhost:3000/${updatedPayment.to_user}?payment=true`, 303)
    }
    else {
        return NextResponse.json({success:false,message:"Payment Verification Failed"})
    }
}