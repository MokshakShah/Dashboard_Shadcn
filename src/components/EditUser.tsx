"use client"
import { SheetContent,SheetHeader,SheetTitle,SheetDescription } from "@/components/ui/sheet"
import { useForm } from "react-hook-form"
import { z } from "zod"
 import { zodResolver } from "@hookform/resolvers/zod"
// import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "./ui/form"
import { Input } from "./ui/input"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "./ui/button"

const formSchema = z.object({
  username: z.string().min(2,{message:"Atleast 2 letters"}).max(50,{message:"Atleast 2 letters"}),
  email:z.string().email({message:"Invalid email"}),
  phone:z.string().min(10,{message:"Atleast 10 digits"}).max(15,{message:"Atmost 15 digits"}),
  location:z.string().min(2,{message:"Atleast 2 letters"}).max(50,{message:"Atmost 50 letters"}),
  role:z.enum(["admin","user"]),
})

const EditUser = () => {
     const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "John Doe",
      email: "john.doe12@gmail.com",
      phone: "+91 230909345709",
      location: "Mumbai,India",
      role: "admin",

    },
  })
  return (
    <SheetContent>
        <SheetHeader>
        <SheetTitle className="mb-4">Edit User</SheetTitle>
        <SheetDescription asChild>
            <Form {...form}>
                <form className="space-y-4>">
                  <FormField control={form.control} name="username" render={({field})=>(
                    <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                            <Input  {...field} />
                        </FormControl>
                            <FormDescription>
                            This is your public display name.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}/>
                    

                    <FormField control={form.control} name="email" render={({field})=>(
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input  {...field} />
                        </FormControl>
                            <FormDescription>
                            This is your public email.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}/>

                    <FormField control={form.control} name="phone" render={({field})=>(
                    <FormItem>
                        <FormLabel>Phone no</FormLabel>
                        <FormControl>
                            <Input  {...field} />
                        </FormControl>
                            <FormDescription>
                            Admin will see the change in your phone number.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}/>


                    <FormField control={form.control} name="location" render={({field})=>(
                    <FormItem>
                        <FormLabel>Location</FormLabel>
                        <FormControl>
                            <Input  {...field} />
                        </FormControl>
                            <FormDescription>
                            This is the public location.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}/>


                    <FormField control={form.control} name="username" render={({field})=>(
                    <FormItem>
                        <FormLabel>Role</FormLabel>
                        <FormControl>
                        <Select>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Admin">Admin</SelectItem>
                                <SelectItem value="User">User</SelectItem>
                            </SelectContent>
                        </Select>
                        </FormControl>
                            <FormDescription>
                            Only verified users can be admin.
                        </FormDescription>
                        <FormMessage />
                    </FormItem>
                    )}/>


                    <Button type="submit">Submit</Button>
                </form>
            </Form>
        </SheetDescription>
        </SheetHeader>
    </SheetContent>
  )
}

export default EditUser
