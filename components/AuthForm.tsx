"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
// import { createAccount, signInUser } from "@/lib/actions/user.actions";
// import OtpModal from "@/components/OTPModal";


const formSchema = z.object( {
    username: z.string().min(2).max(50),
});

type FormType = "sign-in" | "sign-up";

const AuthForm = ({ type }: { type: FormType }) => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };

  return (
    <>
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <h1 className="text-2xl font-bold">
                {type === "sign-in" ? "Sign In" : "Sign Up"}
            </h1>
            {type === 'sign-up' && (
                <FormField 
                    control={form.control} 
                    name="fullName" 
                    render={({ field }) => (
                        <FormItem>
                            <div className="shad-form-item">
                                <FormLabel className="shad-form-label">Full Name</FormLabel>

                                <FormControl>
                                    <Input placeholder="Enter your full name" className="shad-input" {...field} />
                                </FormControl>
                            </div>
                        
                            <FormMessage className="shad-form-message" />
                        </FormItem>
                    )}
                />
            )}

            <FormField 
                    control={form.control} 
                    name="email" 
                    render={({ field }) => (
                        <FormItem>
                            <div className="shad-form-item">
                                <FormLabel className="shad-form-label">Email</FormLabel>

                                <FormControl>
                                    <Input placeholder="Enter your email" type="email" className="shad-input" {...field} />
                                </FormControl>
                            </div>
                        
                            <FormMessage className="shad-form-message" />
                        </FormItem>
                    )}
                />

            <Button type="submit" className="w-full">
                Submit
            </Button>
        </form>
    </Form>
    {/* OTP Verification */}
    </>
  )
};

export default AuthForm;