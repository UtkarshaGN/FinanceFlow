"use client"
import { useState } from "react";
import { Button } from "./ui/Button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "./ui/Modal";
import EmojiPicker from "emoji-picker-react";
import { IEmojiObject } from "@/utils/types";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "./ui/Select";
import { Input } from "./ui/input";
import { INCOME_CATEGORY_CONSTANTS } from "@/utils/constant";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/Popover";
import { ChevronDownIcon } from "lucide-react";
import { Calendar } from "./ui/Calendar";


export default function IncomeModal() {

  const[showEmojiPicker, setShowEmojiPicker] = useState(false)
  const[selectedEmoji, setSelectedEmoji] = useState("🎯")

  const[title, setTitle] = useState("")
  const [category, setCategory] = useState("")
  const[amount, setAmount] = useState("")
  const [date, setDate] = useState<Date | null>(null)
  const[open, setOpen] = useState(false)

  const handleEmojiSelect =(emojiObj:IEmojiObject)=>{
    setSelectedEmoji(emojiObj.emoji)
   setShowEmojiPicker(false) 
  }

  return (
    <div className="flex shrink-0">
      <Dialog>
        <DialogTrigger  render={<Button className="whitespace-nowrap" />}>
          Add button
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Income</DialogTitle>
            <DialogDescription>Add in five min</DialogDescription>
          </DialogHeader>
          {/*Emoji select*/}
        <div className="flex flex-col">
        <span onClick ={()=> setShowEmojiPicker(!showEmojiPicker)}className="text-2xl cursor-pointer px-3  py-1  rounded-full border border-gray-200">{selectedEmoji}</span>
        {showEmojiPicker?
        <div>
          <EmojiPicker onEmojiClick={handleEmojiSelect}/>
        </div>: null}
      </div>

      {/*Title*/}
      <div className="w-full flex flex-col gap-2 ">
      <span className="text-md font-medium">Title</span>
      <Input className='mt-1 border border-gray-100 p-3' placeholder="Enter your income"
      value={title}
      onChange={(e)=>setTitle(e.target.value)}/>
      </div>

       {/*Select category*/}
       <div className="w-full">
        <span className="text-md">Select category</span>
       <Select  onValueChange={(value)=>setCategory(value)}
        value={category}>
        <SelectTrigger className='w-full cursor-pointer mt-3'>
          <SelectValue placeholder ="Select a category"></SelectValue>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Category</SelectLabel>
            {INCOME_CATEGORY_CONSTANTS.map((item)=>(
              <SelectItem key={item.value} value={item.title} className="cursor-pointer">{item.title}</SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
        </Select>
       </div>

      {/*amount*/}
      <div className="w-full">
        <span className="font-medium">Amount</span>
        <Input placeholder="0.00" type="number" value={amount} onChange={(e)=>setAmount(e.target.value)}/>
      </div>

        {/*date picker*/}
      
      <div className=" flex flex-col gap-3">
        <span className="font-medium">Date</span>
       <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger  className="cursor-pointer">
          <Button variant="outline" className=" w-full flex justify-between">{date ? new Date(date).toLocaleDateString():"Select Date"}
            <ChevronDownIcon/>
          </Button>
        </PopoverTrigger>
        <PopoverContent>

          <Calendar
          mode='single'
          selected={date?? undefined}
          captionLayout="dropdown"
          onSelect={(date)=>{
            setDate(date ??null);
            setOpen(false)
          }}/>
        </PopoverContent>
          </Popover>
        
      </div>
     
     {/*button*/}
     <DialogFooter>
      <DialogClose>
        <Button variant='outline'>Close</Button>
      </DialogClose>
      <Button variant='outline'>Add income</Button>
     </DialogFooter>
        </DialogContent>
      </Dialog>

      
    </div>
  )
}
