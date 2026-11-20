"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import React, { useState } from "react"
import Image from "next/image"
import { Button } from "./ui/button"
import { verifySecret, sendEmailOTP } from "@/lib/actions/user.actions"
import { useRouter } from "next/navigation"

const OTPModal = ({accountId, email}: {accountId: string, email: string}) => {

    const router = useRouter();

    const [isOpen, setIsOpen] = useState(true);
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const sessionId = await verifySecret({accountId, password});

            if(sessionId) router.push('/');
        } catch (error) {
            console.log("Failed to verify OTP", error);
        }
        setIsLoading(false);
    };

    const handleResendOtp = async () => {
        await sendEmailOTP({email});
    };

  return (
    <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
        <AlertDialogContent className="h-72">
            <AlertDialogHeader className="flex flex-col justify-center">
            <AlertDialogTitle className="h2 text-center">
                Enter Your OTP
                <Image src="/assets/icons/close-dark.svg" alt="close" width={20} height={20} onClick={() => setIsOpen(false)} className="absolute right-2 top-2 cursor-pointer" />
            </AlertDialogTitle>
            <AlertDialogDescription className="subtitle-2">
                We&apos;ve sent a code to <span className="pl-1 text-ternary">{email}</span>
            </AlertDialogDescription>
            </AlertDialogHeader>

            <InputOTP maxLength={6} value={password} onChange={setPassword}>
                <InputOTPGroup className="shad-otp">
                    <InputOTPSlot index={0} className="shad-otp-slot" />
                    <InputOTPSlot index={1} className="shad-otp-slot" />
                    <InputOTPSlot index={2} className="shad-otp-slot" />
                    <InputOTPSlot index={3} className="shad-otp-slot" />
                    <InputOTPSlot index={4} className="shad-otp-slot" />
                    <InputOTPSlot index={5} className="shad-otp-slot" />
                </InputOTPGroup>
            </InputOTP>

            <AlertDialogFooter>

                <div className="flex w-full flex-col gap-4">
                    <AlertDialogAction onClick={handleSubmit} className="py-5" type="button">
                        Submit
                        {isLoading && (
                            <Image src="/assets/icons/loader.svg" alt="loader" width={20} height={20} className="ml-2 animate-spin" />
                        )}
                    </AlertDialogAction>

                    <div className="subtitle-2 mt-2 text-center text-gray-600">
                        Didn&apos;t get a code?
                        <Button type="button" variant="link" className="pl-1 text-ternary" onClick={handleResendOtp}>Resend OTP</Button>
                    </div>

                </div>

            </AlertDialogFooter>
        </AlertDialogContent>
    </AlertDialog>
  )
}

export default OTPModal
