"use client"
import { useState } from "react";
import { Button } from "./ui/Button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/Modal";
import EmojiPicker from "emoji-picker-react";


export default function IncomeModal() {

  const[showEmojiPicker, setShowEmojiPicker] = useState(false)
  const handleEmojiSelect =()=>{}
  return (
    <div>
      <Dialog>
        <DialogTrigger  render={<Button />}>
          Add button
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Income</DialogTitle>
            <DialogDescription>Add in five min</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col">
        <span onClick ={()=> setShowEmojiPicker(!showEmojiPicker)}className="text-2xl cursor-pointer px-3  py-1  rounded-full border border-gray-200">Emoji</span>
        {showEmojiPicker?
        <div>
          <EmojiPicker onEmojiClick={handleEmojiSelect}/>
        </div>: null}
      </div>
        </DialogContent>
      </Dialog>

      
    </div>
  )
}
