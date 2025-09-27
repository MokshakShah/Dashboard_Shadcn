"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Card } from "./ui/card"
import { ScrollArea } from "./ui/scroll-area"
import { PopoverContent, PopoverTrigger,Popover } from "./ui/popover";
import React, { use, useState } from "react";
import { Button } from "./ui/button";
import {  CalendarIcon } from "lucide-react";
import {format} from "date-fns";
import { Calendar } from "./ui/calendar";


const TodoList = () => {
    const [date, setDate] = useState<Date | undefined>(new Date());
    const [open,setOpen]=useState(false);
  return (
    <div>
        <h1 className="text-lg font-medium mb-6">Todo List</h1>
    <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
            <Button className="w-full">
                <CalendarIcon/>
                {date?format(date,"PPP"):<span>Pick a date</span>}
            </Button>
        </PopoverTrigger>
        <PopoverContent>
    <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-lg border"/>
    </PopoverContent>
    </Popover>
      <ScrollArea className="max-h-[400px] mt-4 overflow-y-auto">
        <div className="flecx flex-col gap-4">
        <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
        <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
        <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
          <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
          <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
        <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
        <Card>
            <div className="flex items-center gap-4">
                <Checkbox id="item1" />
                <label htmlFor="item1" className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                </label>
            </div>
        </Card>
        </div>
      </ScrollArea>
    </div>
  );
};

export default TodoList
