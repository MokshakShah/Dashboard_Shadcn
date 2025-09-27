import CardList from "@/components/CardList"
import { Badge } from "@/components/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"
import { Progress } from "@/components/ui/progress"
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import EditUser from "@/components/EditUser"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { AppRadialChart } from "@/components/AppRadialChart"


const SingleUserPage = () => {
  return (
    <div>
    <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
            <BreadcrumbPage>John Doe</BreadcrumbPage>
            </BreadcrumbItem>
        </BreadcrumbList>
    </Breadcrumb>




    {/* CONTAINER */}
    <div className="mt-4 flex flex-col xl:flex-row gap-8">
      {/* LEFT */}
        <div className="w-full xl:w-1/3 space-y-6">
        {/* User badge container */}
        <div className="bg-primary-foreground p-4 rounded-lg">
          <h1 className="text-xl font-semibold">User Badge</h1>
          <div className="flex gap-4 mt-4">
            <HoverCard>
  <HoverCardTrigger>
    <BadgeCheck size={35} className="rounded-full bg-blue-500/30 border-1 border-blue-500/50 p-2"/>
  </HoverCardTrigger>
    <HoverCardContent>
    <h1 className="font-bold mb-2"> Verified User </h1>
    <p className="text-sm ">This User has been verified by the admin</p>
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
  <HoverCardTrigger>
    <Shield size={35} className="rounded-full bg-green-500/30 border-1 border-blue-500/50 p-2"/>
  </HoverCardTrigger>
    <HoverCardContent>
    <h1 className="font-bold mb-2"> Admin </h1>
    <p className="text-sm ">Admin users have access to all features and can manage users</p>
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
  <HoverCardTrigger>
    <Candy size={35} className="rounded-full bg-yellow-500/30 border-1 border-blue-500/50 p-2"/>
  </HoverCardTrigger>
    <HoverCardContent>
    <h1 className="font-bold mb-2"> Awarded </h1>
    <p className="text-sm ">This User has been awarded for their contributions.</p>
    </HoverCardContent>
  </HoverCard>

  <HoverCard>
  <HoverCardTrigger>
    <Citrus size={35} className="rounded-full bg-reds-500/30 border-1 border-blue-500/50 p-2"/>
  </HoverCardTrigger>
    <HoverCardContent>
    <h1 className="font-bold mb-2"> Popular </h1>
    <p className="text-sm ">This user has been popular in the community</p>
    </HoverCardContent>
  </HoverCard>
          </div>
        </div>
        {/* INFORMATION container */}
        <div className="bg-primary-foreground p-4 rounded-lg">
          <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">User Information</h1>
      
        <Sheet>
            <SheetTrigger asChild>
              <Button>Edit User</Button>
            </SheetTrigger>
            <EditUser/>
          </Sheet>
          </div>
          <div className="space-y-4 mt-4">
            <div className="flex flex-col gap-3 mb-6">
              <p>Profile Completion</p>
              <Progress value={80} />
              
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">Username :</span>
              <span>John Doe</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold">Email :</span>
              <span>john.doe12@gmail.com</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold">Phone no :</span>
              <span>+91 2309093457092</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold">Location :</span>
              <span>Mumbai,India</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-bold">Badge :</span>
              <Badge>Admin</Badge>
            </div>
          </div>
        </div>

        {/* CARD LIST container */}
        <div className="bg-primary-foreground p-4 rounded-lg">
          <CardList title="Recent Transaction"/>
        </div>
        </div>
        {/* // Right */}

        <div className="w-full xl:w-2/3 space-y-6">
        {/* // User Card Container  */}
        <div className="bg-primary-foreground p-4 rounded-lg">
          <div>

            <Avatar className="size-12">
              <AvatarImage src="https://avatars.githubusercontent.com/u/1486366"/>
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <h1 className="text-2xl font-semi-bold">John Doe</h1>
          </div>
          <p className="text-sm text-muted-foreground space-y-9">Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla adipisci dolorem veniam consequatur sunt similique. </p>
        </div>

        {/* // Chart Container  */}
        <div className="bg-primary-foreground p-4 rounded-lg font-bold text-2xl">User Activity
          <AppRadialChart/>
        </div>
        
        </div>
      </div>
    </div>
  
  )
}

export default SingleUserPage
