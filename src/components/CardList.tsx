import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularContent = [
  {
    id: 1,
    title: "JavaScript Crash Course",
    badge: "Coding",
    image: "https://images.pexels.com/photos/943096/pexels-photo-943096.jpeg?auto=compress&cs=tinysrgb",
    count: 1500,
  },
  {
    id: 2,
    title: "Mastering React",
    badge: "Web Dev",
    image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb",
    count: 1700,
  },
  {
    id: 3,
    title: "UI/UX Design Basics",
    badge: "Design",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb",
    count: 1400,
  },
  {
    id: 4,
    title: "Backend with Node.js",
    badge: "Backend",
    image: "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb",
    count: 1600,
  },
  {
    id: 5,
    title: "Image Generation with AI",
    badge: "AI",
    image: "https://images.pexels.com/photos/3094799/pexels-photo-3094799.jpeg?auto=compress&cs=tinysrgb",
    count: 1200,
  },
];



const latestTransactions = [
  {
    id: 1,
    title: "Subscription Renewal",
    badge: "John Doe",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb",
    count: 1800,
  },
  {
    id: 2,
    title: "Payment for Services",
    badge: "Jane Smith",
    image: "https://images.pexels.com/photos/4969918/pexels-photo-4969918.jpeg?auto=compress&cs=tinysrgb",
    count: 2100,
  },
  {
    id: 3,
    title: "Subscription Renewal",
    badge: "Michael Johnson",
    image: "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb",
    count: 1300,
  },
  {
    id: 4,
    title: "Payment for Services",
    badge: "Lily Adams",
    image: "https://images.pexels.com/photos/712513/pexels-photo-712513.jpeg?auto=compress&cs=tinysrgb",
    count: 2500,
  },
  {
    id: 5,
    title: "New Project Deal",
    badge: "Emma Watson",
    image: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb",
    count: 2750,
  },
];



const CardList = ({title}:{title:string}) => {
const list=title==="Popular Content" ? popularContent : latestTransactions;

  return (
    <div>
      <h1 className="text-lg font-medium mb-5">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map(item=>(
            <Card key={item.id} className="flex-row items-center justify-between gap-4 p-4">
                <div className="w-12 h-12 rounded-sm relative overfflow-hidden">
                <Image src={item.image} alt={item.title} fill className="object-cover p-0" />
                </div>
                <CardContent className="p-0 flex-1">
                    <CardTitle>{item.title}</CardTitle>
                    <Badge variant="secondary">{item.badge}</Badge>
                </CardContent>
                <CardFooter>
                    Count : {item.count/1000} K
                </CardFooter>

            </Card>
        ))}
      </div>
    </div>
  )
}

export default CardList
