import { NextResponse } from "next/server"

export function GET(){
    const UserName=`Mohamed`
    return NextResponse.json({message:`success`,data:{
        UserName
    }})
}